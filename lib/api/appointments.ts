import { API_BASE_URL } from "@/lib/api/config"
import type { Appointment } from "@/types/appointment"

/** An appointment document exactly as the API returns it (MongoDB uses `_id`). */
type ApiAppointment = Omit<Appointment, "id"> & { _id: string }

/** Fetches every appointment request sent by this customer, newest first. */
export async function getAppointmentsByEmail(
  email: string
): Promise<Appointment[]> {
  let response: Response

  try {
    response = await fetch(
      `${API_BASE_URL}/appointments/${encodeURIComponent(email)}`,
      { cache: "no-store" }
    )
  } catch {
    throw new Error(
      "Could not reach the appointments API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load your appointments. Please try again.")
  }

  const appointments = (await response.json()) as ApiAppointment[]

  return appointments
    .map(({ _id, ...appointment }) => ({ ...appointment, id: _id }))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
}


//All appointment get api
export async function getAllAppointments(): Promise<Appointment[]> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/appointments`, { cache: "no-store" })
  } catch {
    throw new Error(
      "Could not reach the appointments API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load appointments. Please try again.")
  }

  const appointments = (await response.json()) as ApiAppointment[]

  return appointments
    .map(({ _id, ...appointment }) => ({ ...appointment, id: _id }))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
}

/** Fetches a single appointment request by its id. */
export async function getAppointmentById(id: string): Promise<Appointment> {
  let response: Response

  try {
    response = await fetch(
      `${API_BASE_URL}/appointmentsid/${encodeURIComponent(id)}`,
      { cache: "no-store" }
    )
  } catch {
    throw new Error(
      "Could not reach the appointments API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load the appointment.")
  }

  const { _id, ...appointment } = (await response.json()) as ApiAppointment

  return { ...appointment, id: _id }
}