import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Lock,
  Scissors,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  formatAppointmentDate,
  formatPrice,
} from "@/lib/appointment-format"

export const metadata: Metadata = {
  title: "Payment — Beardoo",
  description:
    "Review your confirmed appointment and pay securely with Beardoo.",
}

type PaymentPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function readParam(
  params: Record<string, string | string[] | undefined>,
  key: string
) {
  const value = params[key]
  return Array.isArray(value) ? value[0] : value
}

const ALLOWED_IMAGE_HOSTS = new Set([
  "i.ibb.co",
  "lh3.googleusercontent.com",
])

/** Only lets images from hosts configured in `next.config.ts` through. */
function readImageParam(
  params: Record<string, string | string[] | undefined>
) {
  const value = readParam(params, "image")

  if (!value) return undefined

  try {
    const url = new URL(value)
    const isAllowed =
      url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.has(url.hostname)

    return isAllowed ? url.toString() : undefined
  } catch {
    return undefined
  }
}

function Breadcrumbs() {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-xs text-muted-foreground">
        <li>
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href="/dashboard/customer/my-appointments"
            className="transition-colors hover:text-foreground"
          >
            My appointments
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="font-medium text-foreground">Payment</li>
      </ol>
    </nav>
  )
}

const CHECKOUT_POINTS = [
  "Card details are entered on Stripe's secure checkout",
  "Nothing is charged until you confirm on Stripe",
  "Your appointment stays booked while you pay",
]

function StripeCheckoutPanel({ price }: { price: number }) {
  return (
    <div className="rounded-xl border border-border/70 bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">
            Payment
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Complete your booking securely through Stripe.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/70 bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
          <Lock className="size-3" aria-hidden="true" />
          Secure
        </span>
      </div>

      <div className="mt-5 rounded-lg border border-brand/25 bg-brand-soft/70 p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-brand-foreground">
            <CreditCard className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">
              You&apos;ll be redirected to Stripe
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Enter your card details on Stripe&apos;s secure checkout. Once
              payment is complete, you&apos;ll return to Beardoo.
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {CHECKOUT_POINTS.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground"
          >
            <span className="mt-px grid size-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
              <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
            </span>
            {point}
          </li>
        ))}
      </ul>

      <form action="/api/checkout_sessions" method="POST" className="mt-5">
        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
        >
          <Lock aria-hidden="true" />
          Pay {formatPrice(price)}
        </Button>
      </form>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
        By paying you agree to Beardoo&apos;s cancellation policy. Reschedule
        up to 24 hours before your visit.
      </p>

      <Link
        href="/dashboard/customer/my-appointments"
        className="mt-3 block text-center text-xs font-medium text-brand transition-colors hover:text-brand/80"
      >
        Cancel and return to my appointments
      </Link>
    </div>
  )
}

type OrderSummaryProps = {
  serviceName: string
  category: string
  image: string | undefined
  appointmentDate: string
  appointmentTime: string
  duration: number
  price: number
}

function OrderSummary({
  serviceName,
  category,
  image,
  appointmentDate,
  appointmentTime,
  duration,
  price,
}: OrderSummaryProps) {
  return (
    <aside className="order-first rounded-xl border border-border/70 bg-card p-5 sm:p-6 lg:order-0">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Order summary
        </h2>
        <span className="text-[11px] text-muted-foreground">
          1 appointment
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-brand-soft text-brand">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              unoptimized
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <Scissors
              className="size-5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {serviceName}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {category}
            {duration > 0 ? ` · ${duration} min` : ""}
          </p>
        </div>
      </div>

      <dl className="mt-5 space-y-3 border-t border-border/70 pt-4 text-sm">
        <div className="flex items-center gap-2.5">
          <CalendarDays
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <dt className="text-muted-foreground">Date</dt>
          <dd className="ml-auto font-medium text-foreground">
            {formatAppointmentDate(appointmentDate)}
          </dd>
        </div>
        <div className="flex items-center gap-2.5">
          <Clock
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <dt className="text-muted-foreground">Time</dt>
          <dd className="ml-auto font-medium text-foreground">
            {appointmentTime}
            {duration > 0 ? ` · ${duration} min` : ""}
          </dd>
        </div>
      </dl>

      <div className="mt-4 space-y-2 border-t border-border/70 pt-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Service</span>
          <span className="font-medium text-foreground">
            {formatPrice(price)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Booking fee</span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">
            Free
          </span>
        </div>
        <div className="flex items-baseline justify-between border-t border-border/70 pt-3">
          <span className="text-sm font-semibold text-foreground">
            Total due
          </span>
          <span className="text-lg font-semibold text-foreground">
            {formatPrice(price)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-brand-soft/60 p-3">
        <ShieldCheck
          className="mt-0.5 size-4 shrink-0 text-brand"
          aria-hidden="true"
        />
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Paying now confirms your slot. Card details are handled securely by
          Stripe and never touch Beardoo&apos;s servers.
        </p>
      </div>
    </aside>
  )
}

export default async function ServicePaymentPage({
  searchParams,
}: PaymentPageProps) {
  const params = await searchParams

  const serviceName = readParam(params, "service")
  const category = readParam(params, "category") ?? "Beardoo service"
  const image = readImageParam(params)
  const appointmentDate = readParam(params, "date")
  const appointmentTime = readParam(params, "time")
  const canceled = readParam(params, "canceled")

  const rawPrice = Number(readParam(params, "price"))
  const rawDuration = Number(readParam(params, "duration"))

  const price = Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : 0
  const duration =
    Number.isFinite(rawDuration) && rawDuration > 0 ? rawDuration : 0

  return (
    <section className="bg-muted/20 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Breadcrumbs />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              Secure checkout
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-[40px]">
              Complete your payment
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Your appointment is confirmed. Pay now to secure your slot — it
              only takes a minute.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
            <Lock
              className="size-3.5 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            Secured by Stripe
          </span>
        </div>

        {canceled ? (
          <div
            role="status"
            className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300"
          >
            Payment canceled. Your appointment is still confirmed — you can try
            again whenever you&apos;re ready.
          </div>
        ) : null}

        {serviceName && appointmentDate && appointmentTime && price > 0 ? (
          <div className="mt-7 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <StripeCheckoutPanel price={price} />
            <OrderSummary
              serviceName={serviceName}
              category={category}
              image={image}
              appointmentDate={appointmentDate}
              appointmentTime={appointmentTime}
              duration={duration}
              price={price}
            />
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-border/70 bg-card p-8 text-center sm:p-12">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
              <CreditCard className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
              No appointment selected
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Choose a confirmed appointment from My appointments, then select
              Pay now to continue to checkout.
            </p>
            <Link
              href="/dashboard/customer/my-appointments"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30"
            >
              Go to my appointments
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
