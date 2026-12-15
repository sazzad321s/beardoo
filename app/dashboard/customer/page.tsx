import type { Metadata } from "next"
import Link from "next/link"
import { Ban, CalendarDays, CircleCheck, Clock, Info } from "lucide-react"

import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { buttonVariants } from "@/components/ui/button"
import { getAppointmentStats } from "@/lib/api/appointments"
import { requireUser } from "@/lib/session"
import { cn } from "@/lib/utils"
import type { AppointmentStats } from "@/types/appointment"

export const metadata: Metadata = {
  title: "Customer dashboard — Beardoo",
  description: "A quick look at your appointment requests.",
}

const EMPTY_STATS: AppointmentStats = {
  totalAppointments: 0,
  pendingAppointments: 0,
  confirmedAppointments: 0,
  cancelledAppointments: 0,
}

const STAT_CARDS = [
  {
    key: "totalAppointments",
    label: "Total appointment requests",
    caption: "All time",
    icon: CalendarDays,
    iconClassName:
      "bg-brand-soft text-brand dark:bg-brand/20 dark:text-[#f4b8cb]",
  },
  {
    key: "pendingAppointments",
    label: "Pending appointments",
    caption: "Waiting for the salon",
    icon: Clock,
    iconClassName:
      "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
  },
  {
    key: "confirmedAppointments",
    label: "Confirmed appointments",
    caption: "Ready to pay or attend",
    icon: CircleCheck,
    iconClassName:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
  {
    key: "cancelledAppointments",
    label: "Cancelled appointments",
    caption: "No longer scheduled",
    icon: Ban,
    iconClassName:
      "bg-muted text-muted-foreground dark:bg-white/10 dark:text-white/70",
  },
] as const satisfies readonly {
  key: keyof AppointmentStats
  label: string
  caption: string
  icon: typeof CalendarDays
  iconClassName: string
}[]

function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export default async function CustomerOverviewPage() {
  const session = await requireUser()
  const firstName = session.user.name?.trim().split(/\s+/)[0] ?? "there"

  let stats = EMPTY_STATS
  let error: string | null = null

  try {
    stats = await getAppointmentStats(session.user.id)
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load your appointment stats. Please try again."
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Customer dashboard"
        title={`${getGreeting()}, ${firstName}`}
        description="Here's a quick look at your appointment requests."
        actions={
          <Link
            href="/browse-services"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-9 rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
            )}
          >
            Book a service
          </Link>
        }
      />

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon

          return (
            <article
              key={card.key}
              className="rounded-xl border border-border/70 bg-card p-5 shadow-sm"
            >
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-lg",
                  card.iconClassName
                )}
              >
                <Icon
                  className="size-4.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <p className="mt-4 font-display text-3xl leading-none font-semibold tracking-tight">
                {stats[card.key]}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                {card.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {card.caption}
              </p>
            </article>
          )
        })}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          Please pay within 12 hours after confirmed booking. Otherwise it is
          cancelled.
        </p>
      </div>
    </>
  )
}
