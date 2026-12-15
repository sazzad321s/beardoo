"use client"

import * as React from "react"
import Link from "next/link"
import { Search } from "lucide-react"

import {
  AppointmentStatusBadge,
  PaymentBadge,
} from "@/components/dashboard/appointment-badges"
import { AppointmentFilters } from "@/components/dashboard/appointment-filters"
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
import {
  cancelAppointment,
  updateAppointmentStatus,
} from "@/lib/action/appointments"
import {
  formatAppointmentDate,
  formatPrice,
  formatRequestedAt,
} from "@/lib/appointment-format"
import { cn } from "@/lib/utils"
import type { Appointment } from "@/types/appointment"

const ACTION_BUTTON =
  "inline-flex h-7 items-center justify-center rounded-md border px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

const VIEW_BUTTON = cn(
  ACTION_BUTTON,
  "border-border bg-background hover:bg-muted"
)

const CONFIRM_BUTTON =
  "inline-flex h-7 items-center justify-center rounded-md bg-brand px-2.5 text-[11px] font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-60"

const CANCEL_BUTTON = cn(
  ACTION_BUTTON,
  "border-destructive/30 bg-background text-destructive hover:bg-destructive/10"
)

const TABLE_HEAD_CLASS =
  "h-11 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"

function CustomerCell({ appointment }: { appointment: Appointment }) {
  return (
    <div className="min-w-0">
      <p className="text-[13px] font-semibold text-foreground">
        {appointment.userName}
      </p>
      <p className="mt-0.5 max-w-44 truncate text-[11px] text-muted-foreground">
        {appointment.userEmail}
      </p>
    </div>
  )
}

function ServiceCell({ appointment }: { appointment: Appointment }) {
  return (
    <div className="min-w-0">
      <p className="line-clamp-2 text-[13px] leading-snug font-semibold text-foreground">
        {appointment.serviceName}
      </p>
      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
        {appointment.category}
      </p>
    </div>
  )
}

function AppointmentActions({
  appointment,
  isConfirming,
  isCancelling,
  onConfirm,
  onCancel,
}: {
  appointment: Appointment
  isConfirming: boolean
  isCancelling: boolean
  onConfirm: (appointment: Appointment) => void
  onCancel: (appointment: Appointment) => void
}) {
  const isPending = appointment.status === "pending"
  const canCancel = appointment.paymentStatus !== "paid"

  return (
    <div
      className={cn(
        "flex justify-end gap-2",
        isPending ? "items-start" : "items-center"
      )}
    >
      <Link
        href={`/browse-services/${appointment.serviceId}`}
        className={VIEW_BUTTON}
      >
        View
      </Link>
      {isPending ? (
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            className={CONFIRM_BUTTON}
            onClick={() => onConfirm(appointment)}
            disabled={isConfirming}
          >
            {isConfirming ? "Confirming..." : "Confirm"}
          </button>
          {canCancel ? (
            <button
              type="button"
              className={CANCEL_BUTTON}
              onClick={() => onCancel(appointment)}
              disabled={isCancelling}
            >
              {isCancelling ? "Cancelling..." : "Cancel"}
            </button>
          ) : null}
        </div>
      ) : appointment.status === "confirmed" && canCancel ? (
        <button
          type="button"
          className={CANCEL_BUTTON}
          onClick={() => onCancel(appointment)}
          disabled={isCancelling}
        >
          {isCancelling ? "Cancelling..." : "Cancel"}
        </button>
      ) : null}
    </div>
  )
}

type ManageAppointmentsViewProps = {
  initialAppointments: Appointment[]
  initialError: string | null
}

export function ManageAppointmentsView({
  initialAppointments,
  initialError,
}: ManageAppointmentsViewProps) {
  const [appointments, setAppointments] =
    React.useState<Appointment[]>(initialAppointments)
  const [confirmingId, setConfirmingId] = React.useState<string | null>(null)
  const [cancellingId, setCancellingId] = React.useState<string | null>(null)

  async function handleConfirm(appointment: Appointment) {
    setConfirmingId(appointment.id)

    try {
      await updateAppointmentStatus(appointment.id, "confirmed")
      setAppointments((current) =>
        current.map((item) =>
          item.id === appointment.id ? { ...item, status: "confirmed" } : item
        )
      )
      toast.add({
        type: "success",
        title: "Appointment confirmed",
        description: `${appointment.userName}'s ${appointment.serviceName} request is now confirmed.`,
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not confirm appointment",
        description: "Something went wrong. Please try again.",
      })
    } finally {
      setConfirmingId(null)
    }
  }

  async function handleCancel(appointment: Appointment) {
    setCancellingId(appointment.id)

    try {
      await cancelAppointment(appointment.id)
      setAppointments((current) =>
        current.map((item) =>
          item.id === appointment.id ? { ...item, status: "cancelled" } : item
        )
      )
      toast.add({
        type: "success",
        title: "Appointment cancelled",
        description: `${appointment.userName}'s ${appointment.serviceName} request is now cancelled.`,
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not cancel appointment",
        description: "Something went wrong. Please try again.",
      })
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Admin dashboard"
        title="Manage appointments"
        description="Review new requests, confirm them and cancel when needed."
      />

      {initialError ? (
        <div
          role="alert"
          className="mt-7 rounded-xl border border-destructive/20 bg-destructive/5 p-6"
        >
          <p className="text-sm font-semibold text-destructive">
            Could not load appointments.
          </p>
          <p className="mt-1 text-sm text-destructive/80">{initialError}</p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <AppointmentFilters appointments={appointments} />

            <div className="relative w-full sm:max-w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search customer or service"
                aria-label="Search customer or service"
                className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-background">
            <Table className="min-w-275">
              <TableHeader>
                <TableRow className="border-border/70 bg-muted/40 hover:bg-muted/40">
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[16%] pl-4")}>
                    Customer
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[15%]")}>
                    Service
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[10%]")}>
                    Date &amp; time
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[15%]")}>
                    Message
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[8%]")}>
                    Price
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[9%]")}>
                    Status
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[9%]")}>
                    Payment
                  </TableHead>
                  <TableHead className={cn(TABLE_HEAD_CLASS, "w-[10%]")}>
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
                      colSpan={9}
                      className="py-12 text-center text-sm text-muted-foreground"
                    >
                      No appointment requests yet.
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
                          <CustomerCell appointment={appointment} />
                        </TableCell>
                        <TableCell className="py-3.5 whitespace-normal">
                          <ServiceCell appointment={appointment} />
                        </TableCell>
                        <TableCell className="py-3.5 whitespace-normal">
                          <p className="text-[13px] leading-snug font-semibold text-foreground">
                            {formatAppointmentDate(
                              appointment.appointmentDate
                            )}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {appointment.appointmentTime}
                          </p>
                        </TableCell>
                        <TableCell className="py-3.5 text-[11px] leading-relaxed whitespace-normal text-muted-foreground">
                          {appointment.additionalMessage || "—"}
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
                        <TableCell className="py-3.5 whitespace-normal">
                          <p className="text-[11px] text-muted-foreground">
                            {requestedAt.date}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {requestedAt.time}
                          </p>
                        </TableCell>
                        <TableCell className="py-3.5 pr-4">
                          <AppointmentActions
                            appointment={appointment}
                            isConfirming={confirmingId === appointment.id}
                            isCancelling={cancellingId === appointment.id}
                            onConfirm={handleConfirm}
                            onCancel={handleCancel}
                          />
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Scroll sideways to see every column. New requests stay pending
            until they are confirmed.
          </p>
        </>
      )}
    </>
  )
}
