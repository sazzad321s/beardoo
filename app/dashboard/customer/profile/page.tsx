import type { Metadata } from "next"

import { ProfileView } from "@/components/dashboard/profile-view"
import { requireUser } from "@/lib/session"

export const metadata: Metadata = {
  title: "My profile — Beardoo",
  description: "Keep your contact details and photo up to date.",
}

export default async function CustomerProfilePage() {
  const session = await requireUser()

  return <ProfileView role="customer" user={session.user} />
}
