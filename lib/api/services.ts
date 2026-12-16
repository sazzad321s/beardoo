import { API_BASE_URL } from "@/lib/api/config"
import { authFetch } from "@/lib/server"
import type { Service } from "@/types/service"

/** A service document exactly as the API returns it (MongoDB uses `_id`). */
type ApiService = Omit<Service, "id"> & { _id: string }

/** Fetches services from the Beardoo API, optionally filtered by a query string (e.g. `search=cut&sort=low-to-high`). */
export async function getServices(query = ""): Promise<Service[]> {
  const path = query ? `/services?${query}` : "/services"
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" })
  } catch {
    throw new Error(
      "Could not reach the services API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load services. Please try again.")
  }

  const services = (await response.json()) as ApiService[]

  return services.map(({ _id, ...service }) => ({ ...service, id: _id }))
}


//service details api
export async function getServiceById(id: string): Promise<Service> {
  let response: Response

  try {
    response = await authFetch(`${API_BASE_URL}/services/${id}`, {
      cache: "no-store",
    })
  } catch {
    throw new Error(
      "Could not reach the services API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load service details. Please try again.")
  }

  const service = (await response.json()) as ApiService

  return { ...service, id: service._id }
}
