import type { Metadata } from "next"

import { MyAppointmentsView } from "@/components/dashboard/my-appointments-view"
import { getAppointmentsByEmail } from "@/lib/api/appointments"
import { requireUser } from "@/lib/session"
import type { Appointment } from "@/types/appointment"

export const metadata: Metadata = {
  title: "My appointments — Beardoo",
  description:
    "Every appointment request you have sent, with its status and payment.",
}

export default async function MyAppointmentsPage() {
  const session = await requireUser()

  let appointments: Appointment[] = []
  let error: string | null = null

  try {
    appointments = await getAppointmentsByEmail(session.user.email)
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load your appointments. Please try again."
  }

  return (
    <MyAppointmentsView appointments={appointments} initialError={error} />
  )
}
