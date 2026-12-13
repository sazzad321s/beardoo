import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServiceDetailsView } from "@/components/service-details-view"
import { getServiceById } from "@/lib/api/services"
import { normalizeRole } from "@/lib/roles"
import { requireUser } from "@/lib/session"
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

  const { id } = await params

  let service: Service | null = null

  try {
    service = await getServiceById(id)
  } catch (error) {
    console.error("Failed to load service details:", error)
  }

  if (!service) notFound()

  return <ServiceDetailsView service={service} canBook={canBook} />
}
