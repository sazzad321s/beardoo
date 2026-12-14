/** Uploads an image through our server route and returns its public URL. */
export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData()
  formData.append("file", file)

  let response: Response

  try {
    response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })
  } catch {
    throw new Error(
      "Image upload failed. Please check your connection and try again."
    )
  }

  const result = (await response.json()) as { url?: string; error?: string }

  if (!response.ok || !result.url) {
    throw new Error(result.error ?? "Image upload failed. Please try again.")
  }

  return result.url
}
