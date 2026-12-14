import type { Metadata } from "next"

import { ProfileView } from "@/components/dashboard/profile-view"
import { requireUser } from "@/lib/session"

export const metadata: Metadata = {
  title: "My profile — Beardoo",
  description: "Keep your admin details up to date.",
}

export default async function AdminProfilePage() {
  const session = await requireUser()

  return <ProfileView role="admin" user={session.user} />
}
