import type { Metadata } from "next"
import {
  CalendarDays,
  CircleCheck,
  Clock,
  CreditCard,
  Scissors,
  Users,
} from "lucide-react"

import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import {
  getTotalCollectedAmount,
  getTransactions,
} from "@/lib/api/transactions"
import { getTotalUsers } from "@/lib/api/users"
import { formatPrice } from "@/lib/appointment-format"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Admin overview — Beardoo",
  description: "How the salon is doing today.",
}

/**
 * Sample figures for the sections that are not wired to the API yet.
 * Replace them one by one once their endpoints are ready.
 */
const PLACEHOLDER = {
  activeServices: 9,
  totalServices: 10,
  totalAppointments: 7,
  pendingAppointments: 3,
  confirmedAppointments: 3,
}

const BRAND_ICON =
  "bg-brand-soft text-brand dark:bg-brand/20 dark:text-[#f4b8cb]"

export default async function AdminOverviewPage() {
  let totalCustomers = 0
  let transactionCount = 0
  let totalCollected = 0
  let error: string | null = null

  try {
    const [loadedCustomers, transactions, loadedTotalCollected] =
      await Promise.all([
        getTotalUsers(),
        getTransactions(),
        getTotalCollectedAmount(),
      ])
    totalCustomers = loadedCustomers
    transactionCount = transactions.length
    totalCollected = loadedTotalCollected
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load the salon overview. Please try again."
  }

  const cards = [
    {
      key: "customers",
      label: "Total registered customers",
      caption: "Customer accounts",
      value: totalCustomers,
      icon: Users,
      iconClassName: BRAND_ICON,
    },
    {
      key: "services",
      label: "Total active services",
      caption: `${PLACEHOLDER.totalServices} services in total`,
      value: PLACEHOLDER.activeServices,
      icon: Scissors,
      iconClassName: BRAND_ICON,
    },
    {
      key: "requests",
      label: "Total appointment requests",
      caption: "All time",
      value: PLACEHOLDER.totalAppointments,
      icon: CalendarDays,
      iconClassName: BRAND_ICON,
    },
    {
      key: "pending",
      label: "Pending appointments",
      caption: "Need your review",
      value: PLACEHOLDER.pendingAppointments,
      icon: Clock,
      iconClassName:
        "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    },
    {
      key: "confirmed",
      label: "Confirmed appointments",
      caption: "Scheduled visits",
      value: PLACEHOLDER.confirmedAppointments,
      icon: CircleCheck,
      iconClassName:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    },
    {
      key: "payments",
      label: "Total successful payments",
      caption: `${formatPrice(totalCollected)} collected`,
      value: transactionCount,
      icon: CreditCard,
      iconClassName:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    },
  ]

  return (
    <>
      <DashboardPageHeader
        eyebrow="Admin dashboard"
        title="Overview"
        description="How the salon is doing today."
      />

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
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
                {card.value}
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
    </>
  )
}
