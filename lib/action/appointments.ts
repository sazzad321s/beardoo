import { API_BASE_URL } from "@/lib/api/config"
import type { NewAppointmentInput } from "@/types/appointment"

/**
 * Sends an appointment request to the Beardoo API.
 * New requests always start as `pending` and `unpaid`.
 */
export async function createAppointmentRequest(
  input: NewAppointmentInput
): Promise<void> {
  const payload = {
    ...input,
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: new Date().toISOString(),
  }

  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/appointments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(
      "Could not reach the appointments API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error(
      "Could not send your appointment request. Please try again."
    )
  }
}
