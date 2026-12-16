import { API_BASE_URL } from "@/lib/api/config"
import type { Appointment, AppointmentStats } from "@/types/appointment"
import { authFetch } from "../server";

/** An appointment document exactly as the API returns it (MongoDB uses `_id`). */
type ApiAppointment = Omit<Appointment, "id"> & { _id: string }

/** Fetches every appointment request sent by this customer, newest first. */
export async function getAppointmentsByEmail(
  email: string
): Promise<Appointment[]> {
  let response: Response

  try {
    const api = `${API_BASE_URL}/appointments/${encodeURIComponent(email)}`;
    response = await authFetch(api, { cache: "no-store" });
  }
    
   catch {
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
    response = await authFetch(`${API_BASE_URL}/appointments`, {
      cache: "no-store",
    })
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
    response = await authFetch(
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


export async function getBookedSlots(
  appointmentDate: string,
  serviceId: string
): Promise<string[]> {
  const res = await authFetch(
    `${API_BASE_URL}/appointments/booked-slots?appointmentDate=${appointmentDate}&serviceId=${serviceId}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch booked slots");

  return res.json();
}



export async function getAppointmentStats(
  userId: string
): Promise<AppointmentStats> {
  const res = await authFetch(
    `${API_BASE_URL}/appointments/stats/${userId}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch appointment stats");

  return res.json();
}




export async function getAllAppointmentStats() {
  const res = await authFetch(`${API_BASE_URL}/appointments/stats`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch appointment stats");

  return res.json();
}