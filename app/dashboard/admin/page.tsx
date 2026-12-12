import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { requireUser } from "@/lib/session"

export default async function AdminOverviewPage() {
  const session = await requireUser()
  const firstName = session.user.name?.trim().split(/\s+/)[0] ?? "there"

  return (
    <DashboardPageHeader
      eyebrow="Administration"
      title={`Welcome back, ${firstName}`}
      description="Your admin dashboard overview."
    />
  )
}
