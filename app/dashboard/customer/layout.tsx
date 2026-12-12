import { redirect } from "next/navigation"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { normalizeRole } from "@/lib/roles"
import { requireUser } from "@/lib/session"

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireUser()

  if (normalizeRole(session.user.role) === "admin") {
    redirect("/dashboard/admin")
  }

  return (
    <DashboardShell
      role="customer"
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
