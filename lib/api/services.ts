import { API_BASE_URL } from "@/lib/api/config"
import type { Service } from "@/types/service"

/** A service document exactly as the API returns it (MongoDB uses `_id`). */
type ApiService = Omit<Service, "id"> & { _id: string }

/** Fetches every service from the Beardoo API, newest first. */
export async function getServices(): Promise<Service[]> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/services`, { cache: "no-store" })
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
