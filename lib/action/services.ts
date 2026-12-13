import { API_BASE_URL } from "@/lib/api/config"
import type { NewServiceInput, Service } from "@/types/service"

type CreateServiceResponse = {
  acknowledged: boolean
  insertedId?: string
}

/** Uploads the local file to ImgBB through our server route and returns its URL. */
async function uploadServiceImage(file: File) {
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

/** Creates a service through the Beardoo API and returns it in table shape. */
export async function createService(input: NewServiceInput): Promise<Service> {
  const image = input.image ? await uploadServiceImage(input.image) : null
  const createdAt = new Date().toISOString()

  const payload = {
    name: input.name,
    category: input.category,
    description: input.description,
    price: input.price,
    durationMinutes: input.durationMinutes,
    status: input.status,
    image,
    createdAt,
  }

  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(
      "Could not reach the services API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not save the service. Please try again.")
  }

  const result = (await response.json()) as CreateServiceResponse

  return {
    ...payload,
    id: result.insertedId ?? crypto.randomUUID(),
  }
}

/** Updates an existing service and returns it in table shape. */
export async function updateService(
  service: Service,
  input: NewServiceInput
): Promise<Service> {
  // Keep the current image unless the user picked a new file.
  const image = input.image
    ? await uploadServiceImage(input.image)
    : service.image

  const payload = {
    name: input.name,
    category: input.category,
    description: input.description,
    price: input.price,
    durationMinutes: input.durationMinutes,
    status: input.status,
    image,
  }

  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/services/${service.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(
      "Could not reach the services API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not update the service. Please try again.")
  }

  return { ...service, ...payload }
}

/** Deletes a service from the Beardoo API. */
export async function deleteService(service: Service): Promise<void> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/services/${service.id}`, {
      method: "DELETE",
    })
  } catch {
    throw new Error(
      "Could not reach the services API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not delete the service. Please try again.")
  }
}
