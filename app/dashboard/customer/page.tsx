import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { requireUser } from "@/lib/session"

export default async function CustomerOverviewPage() {
  const session = await requireUser()
  const firstName = session.user.name?.trim().split(/\s+/)[0] ?? "there"

  return (
    <DashboardPageHeader
      eyebrow="My Account"
      title={`Welcome back, ${firstName}`}
      description="Your customer dashboard overview."
    />
  )
}
