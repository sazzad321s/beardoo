import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServiceDetailsView } from "@/components/service-details-view"
import { getServiceById } from "@/lib/api/services"
import { normalizeRole } from "@/lib/roles"
import { requireUser } from "@/lib/session"
import type { AppointmentCustomer } from "@/types/appointment"
import type { Service } from "@/types/service"

export const metadata: Metadata = {
  title: "Service details — Beardoo",
  description:
    "See what a Beardoo service includes, how long it takes and what it costs.",
}

type ServiceDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  // Only signed-in users can open a service page.
  const session = await requireUser()
  const canBook = normalizeRole(session.user.role) === "customer"

  // Admins only view details, so they do not need customer details.
  const customer: AppointmentCustomer | null = canBook
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        phone: session.user.phone ?? "",
      }
    : null

  const { id } = await params

  let service: Service | null = null

  try {
    service = await getServiceById(id)
  } catch (error) {
    console.error("Failed to load service details:", error)
  }

  if (!service) notFound()

  return <ServiceDetailsView service={service} customer={customer} />
}
