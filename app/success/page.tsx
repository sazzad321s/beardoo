import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { CalendarDays, Check, Home, Mail, ReceiptText } from "lucide-react"

import { verifyCheckoutPayment } from "@/lib/action/transactions"
import { formatPrice } from "@/lib/appointment-format"
import { stripe } from "@/lib/stripe"

export const metadata: Metadata = {
  title: "Payment successful — Beardoo",
  description: "Your Beardoo appointment payment was successful.",
}

const PRIMARY_BUTTON =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30"

const SECONDARY_BUTTON =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  if (!session_id) {
    redirect("/")
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  })

  if (session.status !== "complete" || session.payment_status !== "paid") {
    redirect("/")
  }

  await verifyCheckoutPayment(session_id)

  const email = session.customer_details?.email ?? session.customer_email
  const amount = session.amount_total
    ? formatPrice(session.amount_total / 100)
    : null

  return (
    <section className="bg-muted/20 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 text-center shadow-sm sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 size-56 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-3xl"
          />

          <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/5">
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </span>

          <p className="relative mt-6 text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Payment successful
          </p>
          <h1 className="relative mt-2 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Thank you for your payment
          </h1>
          <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Your appointment is confirmed and paid. We look forward to seeing
            you at Beardoo.
          </p>

          <dl className="relative mt-8 divide-y divide-border/70 rounded-xl border border-border/70 bg-muted/30 text-left text-sm">
            {email ? (
              <div className="flex items-center gap-3 px-4 py-3.5">
                <Mail
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <dt className="text-muted-foreground">Receipt sent to</dt>
                <dd className="ml-auto max-w-[60%] truncate font-medium text-foreground">
                  {email}
                </dd>
              </div>
            ) : null}
            {amount ? (
              <div className="flex items-center gap-3 px-4 py-3.5">
                <ReceiptText
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <dt className="text-muted-foreground">Amount paid</dt>
                <dd className="ml-auto font-semibold text-foreground">
                  {amount}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/dashboard/customer/my-appointments"
              className={PRIMARY_BUTTON}
            >
              <CalendarDays className="size-4" aria-hidden="true" />
              View my appointments
            </Link>
            <Link href="/" className={SECONDARY_BUTTON}>
              <Home className="size-4" aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          Need help with your booking? Email us at{" "}
          <a
            href="mailto:hello@beardoo.example"
            className="font-medium text-brand underline-offset-4 hover:underline"
          >
            hello@beardoo.example
          </a>
          .
        </p>
      </div>
    </section>
  )
}
