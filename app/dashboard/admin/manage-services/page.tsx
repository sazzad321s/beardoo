import type { Metadata } from "next"

import { ManageServicesView } from "@/components/dashboard/manage-services-view"

export const metadata: Metadata = {
  title: "Manage services — Beardoo",
  description:
    "Add, update, pause or remove the salon services customers can book.",
}

export default function ManageServicesPage() {
  return <ManageServicesView />
}
