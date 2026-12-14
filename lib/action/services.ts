import { API_BASE_URL } from "@/lib/api/config"
import { uploadImage } from "@/lib/upload-image"
import type { NewServiceInput, Service } from "@/types/service"

type CreateServiceResponse = {
  acknowledged: boolean
  insertedId?: string
}

/** Creates a service through the Beardoo API and returns it in table shape. */
export async function createService(input: NewServiceInput): Promise<Service> {
  const image = input.image ? await uploadImage(input.image) : null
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
    ? await uploadImage(input.image)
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


//service delete api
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