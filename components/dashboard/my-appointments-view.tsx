"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Scissors } from "lucide-react"

import {
  AppointmentStatusBadge,
  PaymentBadge,
} from "@/components/dashboard/appointment-badges"
import { AppointmentFilters } from "@/components/dashboard/appointment-filters"
import { CancelAppointmentDialog } from "@/components/dashboard/cancel-appointment-dialog"
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { deleteAppointment } from "@/lib/action/appointments"
import {
  formatAppointmentDate,
  formatPrice,
  formatRequestedAt,
} from "@/lib/appointment-format"
import { cn } from "@/lib/utils"
import type { Appointment } from "@/types/appointment"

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

function getPaymentHref(appointment: Appointment) {
  return `/payment?id=${encodeURIComponent(appointment.id)}`
}

function AppointmentActions({
  appointment,
  onCancel,
}: {
  appointment: Appointment
  onCancel: (appointment: Appointment) => void
}) {
  const canPay =
    appointment.status === "confirmed" &&
    appointment.paymentStatus === "unpaid"

  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        href={`/browse-services/${appointment.serviceId}`}
        className={VIEW_BUTTON}
      >
        View
      </Link>
      {canPay ? (
        <Link href={getPaymentHref(appointment)} className={PAY_BUTTON}>
          Pay now
        </Link>
      ) : appointment.status === "pending" ? (
        <button
          type="button"
          className={CANCEL_BUTTON}
          onClick={() => onCancel(appointment)}
        >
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
  appointments: initialAppointments,
  initialError,
}: MyAppointmentsViewProps) {
  const [appointments, setAppointments] =
    React.useState<Appointment[]>(initialAppointments)
  const [appointmentToCancel, setAppointmentToCancel] =
    React.useState<Appointment | null>(null)

  async function handleCancel(appointment: Appointment) {
    await deleteAppointment(appointment.id)
    setAppointments((current) =>
      current.filter((item) => item.id !== appointment.id)
    )
    setAppointmentToCancel(null)
    toast.add({
      type: "success",
      title: "Appointment cancelled",
      description: `Your ${appointment.serviceName} request has been removed.`,
    })
  }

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
          <AppointmentFilters appointments={appointments} className="mt-6" />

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
                          <AppointmentStatusBadge status={appointment.status} />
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
                            <AppointmentActions
                              appointment={appointment}
                              onCancel={setAppointmentToCancel}
                            />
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

      {appointmentToCancel ? (
        <CancelAppointmentDialog
          appointment={appointmentToCancel}
          onOpenChange={(open) => {
            if (!open) setAppointmentToCancel(null)
          }}
          onConfirm={handleCancel}
        />
      ) : null}
    </>
  )
}
