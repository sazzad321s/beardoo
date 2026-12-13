import type { Metadata } from "next"

import { ManageAppointmentsView } from "@/components/dashboard/manage-appointments-view"
import { getAllAppointments } from "@/lib/api/appointments"
import type { Appointment } from "@/types/appointment"

export const metadata: Metadata = {
  title: "Manage appointments — Beardoo",
  description:
    "Review new appointment requests, confirm them and cancel when needed.",
}

export default async function ManageAppointmentsPage() {
  let appointments: Appointment[] = []
  let error: string | null = null

  try {
    appointments = await getAllAppointments()
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load appointments. Please try again."
  }

  return (
    <ManageAppointmentsView
      initialAppointments={appointments}
      initialError={error}
    />
  )
}
