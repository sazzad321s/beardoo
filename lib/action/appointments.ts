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

  // The API refuses two bookings for the same customer at the same date and
  // time, or a slot that another customer has already taken.
  if (response.status === 409) {
    const { message = "" } = (await response.json().catch(() => ({}))) as {
      message?: string
    }

    throw new Error(
      message.includes("already have an appointment")
        ? "You already booked this date and time for another service."
        : "This slot is already booked. Please choose another time."
    )
  }

  if (!response.ok) {
    throw new Error(
      "Could not send your appointment request. Please try again."
    )
  }
}


//update appointment status api
export async function updateAppointmentStatus(
  id: string,
  status: "pending" | "confirmed" | "cancelled"
) {
  const response = await fetch(
    `${API_BASE_URL}/appointments/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update appointment status");
  }

  return response.json();
}


export async function cancelAppointment(id: string) {
  const res = await fetch(`${API_BASE_URL}/appointments/${id}/cancel`, {
    method: "PATCH",
  });

  if (!res.ok) throw new Error("Failed to cancel appointment");

  return res.json();
}


export async function deleteAppointment(id: string) {
  const res = await fetch(`${API_BASE_URL}/appointments/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete appointment");

  return res.json();
}