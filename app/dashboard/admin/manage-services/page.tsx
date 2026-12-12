import type { Metadata } from "next"

import { ManageServicesView } from "@/components/dashboard/manage-services-view"
import { getServices } from "@/lib/api/services"
import type { Service } from "@/types/service"

export const metadata: Metadata = {
  title: "Manage services — Beardoo",
  description:
    "Add, update, pause or remove the salon services customers can book.",
}

export default async function ManageServicesPage() {
  let services: Service[] = []
  let error: string | null = null

  try {
    services = await getServices()
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load services. Please try again."
  }

  return <ManageServicesView initialServices={services} initialError={error} />
}
