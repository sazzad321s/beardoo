import Image from "next/image"
import Link from "next/link"
import { Scissors } from "lucide-react"

import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import type {
  Appointment,
  AppointmentStatus,
  PaymentStatus,
} from "@/types/appointment"

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  confirmed:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
}

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  unpaid: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
  paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300",
}

const ACTION_BUTTON =
  "inline-flex h-7 items-center justify-center rounded-md border px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

const VIEW_BUTTON = cn(
  ACTION_BUTTON,
  "border-border bg-background hover:bg-muted"
)

const CANCEL_BUTTON = cn(
  ACTION_BUTTON,
  "border-destructive/30 bg-background text-destructive hover:bg-destructive/10"
)

const PAY_BUTTON =
  "inline-flex h-7 items-center justify-center rounded-md bg-brand px-3 text-[11px] font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30"

const TABLE_HEAD_CLASS =
  "h-11 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

/** Turns an `YYYY-MM-DD` value into a readable date such as “19 Dec 2026”. */
function formatAppointmentDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

/** Splits an ISO timestamp into a short date and time for the Requested column. */
function formatRequestedAt(value: string) {
  const requestedAt = new Date(value)

  return {
    date: requestedAt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: requestedAt.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }
}

function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium capitalize",
        STATUS_STYLES[status]
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium capitalize",
        PAYMENT_STYLES[status]
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

function ServiceCell({ appointment }: { appointment: Appointment }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
        {appointment.serviceImage ? (
          <Image
            src={appointment.serviceImage}
            alt=""
            fill
            unoptimized
            sizes="40px"
            className="object-cover"
          />
        ) : (
          <Scissors className="size-4" strokeWidth={1.6} aria-hidden="true" />
        )}
      </span>
      <div className="min-w-0">
        <p className="line-clamp-2 text-[13px] leading-snug font-semibold text-foreground">
          {appointment.serviceName}
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {appointment.category}
        </p>
      </div>
    </div>
  )
}

function AppointmentActions({ appointment }: { appointment: Appointment }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        href={`/browse-services/${appointment.serviceId}`}
        className={VIEW_BUTTON}
      >
        View
      </Link>
      {appointment.status === "confirmed" ? (
        <button type="button" className={PAY_BUTTON}>
          Pay now
        </button>
      ) : appointment.status === "pending" ? (
        <button type="button" className={CANCEL_BUTTON}>
          Cancel
        </button>
      ) : null}
    </div>
  )
}

type MyAppointmentsViewProps = {
  appointments: Appointment[]
  initialError: string | null
}

export function MyAppointmentsView({
  appointments,
  initialError,
}: MyAppointmentsViewProps) {
  const counts = {
    pending: appointments.filter(({ status }) => status === "pending").length,
    confirmed: appointments.filter(({ status }) => status === "confirmed")
      .length,
    cancelled: appointments.filter(({ status }) => status === "cancelled")
      .length,
  }

  const filters = [
    { label: "All", count: appointments.length, active: true },
    { label: "Pending", count: counts.pending, active: false },
    { label: "Confirmed", count: counts.confirmed, active: false },
    { label: "Cancelled", count: counts.cancelled, active: false },
  ]

  return (
    <>
      <DashboardPageHeader
        eyebrow="Customer dashboard"
        title="My appointments"
        description="Every request you have sent, with its status and payment."
        actions={
          <Link
            href="/browse-services"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 active:translate-y-px"
          >
            Book a service
          </Link>
        }
      />

      {initialError ? (
        <div
          role="alert"
          className="mt-7 rounded-xl border border-destructive/20 bg-destructive/5 p-6"
        >
          <p className="text-sm font-semibold text-destructive">
            Could not load your appointments.
          </p>
          <p className="mt-1 text-sm text-destructive/80">{initialError}</p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.label}
                type="button"
                aria-pressed={filter.active}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  filter.active
                    ? "border-transparent bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:bg-muted"
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "text-[11px]",
                    filter.active
                      ? "text-background/70"
                      : "text-muted-foreground"
                  )}
                >
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-background">
            <Table className="min-w-200">
              <TableHeader>
                <TableRow className="border-border/70 bg-muted/40 hover:bg-muted/40">
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[30%] pl-4")}>
                    Service
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[16%]")}>
                    Appointment
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[10%]")}>
                    Price
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[12%]")}>
                    Status
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[11%]")}>
                    Payment
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[13%]")}>
                    Requested
                  </TableHead>
                  <TableHead className="pr-4 text-right">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {appointments.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="py-12 text-center text-sm text-muted-foreground"
                    >
                      You haven&apos;t requested an appointment yet.{" "}
                      <Link
                        href="/browse-services"
                        className="font-medium text-brand underline-offset-4 hover:underline"
                      >
                        Browse services
                      </Link>
                    </TableCell>
                  </TableRow>
                ) : (
                  appointments.map((appointment) => {
                    const requestedAt = formatRequestedAt(
                      appointment.createdAt
                    )

                    return (
                      <TableRow
                        key={appointment.id}
                        className="border-border/70 align-middle"
                      >
                        <TableCell className="py-3.5 pl-4">
                          <ServiceCell appointment={appointment} />
                        </TableCell>
                        <TableCell className="py-3.5">
                          <p className="text-[13px] font-semibold text-foreground">
                            {formatAppointmentDate(
                              appointment.appointmentDate
                            )}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {appointment.appointmentTime}
                          </p>
                        </TableCell>
                        <TableCell className="py-3.5 text-[13px] font-medium text-foreground">
                          {formatPrice(appointment.price)}
                        </TableCell>
                        <TableCell className="py-3.5">
                          <StatusBadge status={appointment.status} />
                        </TableCell>
                        <TableCell className="py-3.5">
                          <PaymentBadge status={appointment.paymentStatus} />
                        </TableCell>
                        <TableCell className="py-3.5">
                          <p className="text-[11px] text-muted-foreground">
                            {requestedAt.date}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {requestedAt.time}
                          </p>
                        </TableCell>
                        <TableCell className="py-3.5 pr-4 text-right">
                          <div className="flex justify-end">
                            <AppointmentActions appointment={appointment} />
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Pending requests can be cancelled. Confirmed visits can be paid
            once.
          </p>
        </>
      )}
    </>
  )
}
