import { NextResponse } from "next/server"

const MAX_FILE_SIZE = 2 * 1024 * 1024
const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/avif",
])

export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY

  if (!apiKey) {
    console.error("IMGBB_API_KEY is not set")
    return NextResponse.json(
      { error: "Image upload is not configured." },
      { status: 500 }
    )
  }

  let file: FormDataEntryValue | null

  try {
    const formData = await request.formData()
    file = formData.get("file")
  } catch {
    return NextResponse.json(
      { error: "Invalid upload request." },
      { status: 400 }
    )
  }

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Please choose an image to upload." },
      { status: 400 }
    )
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Only PNG, JPG, WebP or AVIF images are allowed." },
      { status: 415 }
    )
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Image must be 2 MB or smaller." },
      { status: 413 }
    )
  }

  const base64Image = Buffer.from(await file.arrayBuffer()).toString("base64")

  try {
    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: new URLSearchParams({ image: base64Image, name: file.name }),
        cache: "no-store",
      }
    )

    const result = (await response.json()) as {
      data?: { url?: string; display_url?: string }
      error?: { message?: string }
    }

    if (!response.ok || !result.data?.url) {
      console.error("imgbb upload failed:", result.error)
      return NextResponse.json(
        { error: result.error?.message ?? "Image upload failed." },
        { status: 502 }
      )
    }

    return NextResponse.json({
      url: result.data.url,
      displayUrl: result.data.display_url ?? result.data.url,
    })
  } catch (error) {
    console.error("imgbb upload error:", error)
    return NextResponse.json(
      { error: "Image upload failed. Please try again." },
      { status: 502 }
    )
  }
}
