'use client'

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarDays, Scissors } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { createAppointmentRequest } from "@/lib/action/appointments"
import { getBookedSlots } from "@/lib/api/appointments"
import { cn } from "@/lib/utils"
import type { AppointmentCustomer } from "@/types/appointment"
import type { Service } from "@/types/service"

const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
]

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

function Breadcrumbs({ serviceName }: { serviceName: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-xs text-muted-foreground">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-foreground"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href="/browse-services"
            className="transition-colors hover:text-foreground"
          >
            Services
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="min-w-0">
          <span className="block truncate font-medium text-foreground">
            {serviceName}
          </span>
        </li>
      </ol>
    </nav>
  )
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-md border border-border/70 px-2.5 py-2">
      <dt className="truncate text-[11px] leading-none text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1.5 text-[13px] leading-tight font-medium text-foreground">
        {value}
      </dd>
    </div>
  )
}

function ServiceThumbnail({ service }: { service: Service }) {
  if (!service.image) {
    return (
      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
        <Scissors className="size-4" strokeWidth={1.6} aria-hidden="true" />
      </span>
    )
  }

  return (
    <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
      <Image
        src={service.image}
        alt=""
        fill
        unoptimized
        sizes="44px"
        className="object-cover"
      />
    </span>
  )
}

function formatAppointmentDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function AppointmentRequest({
  service,
  customer,
}: {
  service: Service
  customer: AppointmentCustomer
}) {
  const router = useRouter()
  const [appointmentDate, setAppointmentDate] = React.useState("")
  const [appointmentTime, setAppointmentTime] = React.useState("")
  const [bookedSlots, setBookedSlots] = React.useState<string[]>([])
  const [isLoadingSlots, setIsLoadingSlots] = React.useState(false)
  const [message, setMessage] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  // Load the slots that are already taken for the chosen date and service.
  React.useEffect(() => {
    if (!appointmentDate) return

    let ignore = false

    getBookedSlots(appointmentDate, service.id)
      .then((slots) => {
        if (ignore) return
        setBookedSlots(slots)
        setAppointmentTime((current) =>
          slots.includes(current) ? "" : current
        )
      })
      .catch(() => {
        if (!ignore) setBookedSlots([])
      })
      .finally(() => {
        if (!ignore) setIsLoadingSlots(false)
      })

    return () => {
      ignore = true
    }
  }, [appointmentDate, service.id])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!appointmentDate) {
      setError("Please choose an appointment date.")
      return
    }

    const now = new Date()
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`

    if (appointmentDate < today) {
      setError("Please choose today or a future date.")
      return
    }

    if (!appointmentTime) {
      setError("Please choose a time slot.")
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      await createAppointmentRequest({
        serviceId: service.id,
        serviceName: service.name,
        serviceImage: service.image ?? "",
        category: service.category,
        price: service.price,
        durationMinutes: service.durationMinutes,
        appointmentDate,
        appointmentTime,
        userId: customer.id,
        userName: customer.name,
        userEmail: customer.email,
        userPhone: customer.phone,
        additionalMessage: message.trim(),
      })

      toast.add({
        type: "success",
        title: "Appointment requested",
        description: `We sent your request for ${service.name} on ${formatAppointmentDate(appointmentDate)} at ${appointmentTime}. The salon will confirm it soon.`,
      })

      router.push("/dashboard/customer/my-appointments")
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const slotHint = isLoadingSlots
    ? "Checking availability…"
    : appointmentTime
      ? `Selected ${appointmentTime}.`
      : "Choose a date and a slot that suits you."

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-xl bg-muted/50 p-4 sm:p-5"
    >
      <h2 className="font-display text-lg font-semibold tracking-tight">
        Request an appointment
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Your request stays pending until the salon confirms it. You&apos;ll pay
        once it&apos;s confirmed.
      </p>

      <div className="mt-4 space-y-1.5">
        <Label htmlFor="appointment-date" className="text-xs">
          Appointment date
        </Label>
        <div className="relative">
          <Input
            id="appointment-date"
            type="date"
            value={appointmentDate}
            onChange={(event) => {
              const date = event.target.value

              setAppointmentDate(date)
              setAppointmentTime("")
              setBookedSlots([])
              setIsLoadingSlots(Boolean(date))
              setError(null)
            }}
            className="h-10 bg-background pr-9 focus-visible:border-brand focus-visible:ring-brand/25 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
          />
          <CalendarDays
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium">Available time slot</p>
        <div className="mt-2 border-t border-dashed border-border pt-3">
          <div
            role="group"
            aria-label="Available time slots"
            className="grid grid-cols-4 gap-2"
          >
            {TIME_SLOTS.map((slot) => {
              const isBooked = bookedSlots.includes(slot)

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isBooked || isLoadingSlots}
                  onClick={() => {
                    setAppointmentTime(slot)
                    setError(null)
                  }}
                  aria-pressed={appointmentTime === slot}
                  aria-label={
                    isBooked ? `${slot} — already booked` : `Book ${slot}`
                  }
                  className={cn(
                    "h-8 rounded-md border text-[11px] transition-colors",
                    isBooked
                      ? "cursor-not-allowed border-destructive/30 bg-destructive/10 text-destructive/60 line-through dark:text-destructive/70"
                      : appointmentTime === slot
                        ? "border-brand bg-brand font-semibold text-brand-foreground"
                        : "border-border/70 bg-muted text-muted-foreground hover:border-brand/40 hover:text-foreground"
                  )}
                >
                  {slot}
                </button>
              )
            })}
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {slotHint}
          </p>
          {bookedSlots.length > 0 ? (
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span
                className="size-2 rounded-full bg-destructive/50"
                aria-hidden="true"
              />
              Crossed-out slots are already booked.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <Label htmlFor="appointment-message" className="text-xs">
          Additional message (optional)
        </Label>
        <Textarea
          id="appointment-message"
          rows={3}
          maxLength={500}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Anything we should know? For example allergies or a reference photo."
          className="min-h-20 resize-none bg-background focus-visible:border-brand focus-visible:ring-brand/25"
        />
        <p className="text-right text-[11px] text-muted-foreground">
          {message.length}/500
        </p>
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-lg bg-brand-soft p-2">
        <ServiceThumbnail service={service} />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-foreground">
            {service.name}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {service.durationMinutes} min · {formatPrice(service.price)}
          </p>
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-3 rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 h-10 w-full rounded-lg bg-brand font-semibold text-brand-foreground hover:bg-brand/90"
      >
        {isSubmitting ? "Requesting..." : "Request appointment"}
      </Button>
    </form>
  )
}

type ServiceDetailsViewProps = {
  service: Service
  /** Customers can request appointments; admins get `null` and only see details. */
  customer: AppointmentCustomer | null
}

export function ServiceDetailsView({ service, customer }: ServiceDetailsViewProps) {
  const isBookable = service.status === "active"

  return (
    <section className="bg-background py-8 sm:py-10">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Breadcrumbs serviceName={service.name} />

        <div className="mt-6 grid gap-7 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-muted lg:aspect-auto lg:h-full lg:min-h-135">
            {service.image ? (
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 512px, 100vw"
                className="object-cover"
              />
            ) : (
              <span className="grid h-full place-items-center text-muted-foreground">
                <Scissors
                  className="size-10"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="inline-flex rounded-md bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand">
              {service.category}
            </p>

            <h1 className="mt-3 font-display text-3xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-[40px]">
              {service.name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-foreground">
              {formatPrice(service.price)}
            </p>

            <dl className="mt-5 grid grid-cols-3 gap-2">
              <MetaItem
                label="Duration"
                value={`${service.durationMinutes} min`}
              />
              <MetaItem label="Category" value={service.category} />
              <MetaItem
                label="Status"
                value={isBookable ? "Open for booking" : "Paused"}
              />
            </dl>

            <section className="mt-6">
              <h2 className="text-base font-semibold tracking-tight">
                About this service
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </section>

            {customer ? (
              <AppointmentRequest service={service} customer={customer} />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
