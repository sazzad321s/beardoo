"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatAppointmentDate } from "@/lib/appointment-format"
import type { Appointment } from "@/types/appointment"

type CancelAppointmentDialogProps = {
  appointment: Appointment
  onOpenChange: (open: boolean) => void
  /** Deletes the appointment. If it throws, the dialog stays open and shows the error. */
  onConfirm: (appointment: Appointment) => Promise<void>
}

export function CancelAppointmentDialog({
  appointment,
  onOpenChange,
  onConfirm,
}: CancelAppointmentDialogProps) {
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  function handleOpenChange(open: boolean) {
    if (!open) setError(null)
    onOpenChange(open)
  }

  async function handleDelete() {
    setError(null)
    setIsDeleting(true)

    try {
      await onConfirm(appointment)
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not cancel the appointment. Please try again."
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-105">
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-semibold tracking-tight">
            Cancel this appointment?
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            <span className="font-medium text-foreground">
              {appointment.serviceName}
            </span>{" "}
            on {formatAppointmentDate(appointment.appointmentDate)} at{" "}
            {appointment.appointmentTime} will be deleted permanently. This
            can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isDeleting}
            className="h-9 rounded-lg px-4"
          >
            Keep it
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
            className="h-9 rounded-lg bg-destructive px-4 font-semibold text-white hover:bg-destructive/90"
          >
            {isDeleting ? "Cancelling…" : "Cancel appointment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
