import { redirect } from "next/navigation"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { normalizeRole } from "@/lib/roles"
import { requireUser } from "@/lib/session"

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireUser()

  if (normalizeRole(session.user.role) !== "admin") {
    redirect("/dashboard/customer")
  }

  return (
    <DashboardShell
      role="admin"
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }}
    >
      {children}
    </DashboardShell>
  )
}
