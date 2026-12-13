import Image from "next/image"
import Link from "next/link"

import howItWorksImage from "@/public/How_it_works.avif"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const steps = [
  {
    title: "Choose your service",
    description:
      "Compare prices, durations and what each treatment includes.",
  },
  {
    title: "Request a time",
    description:
      "Pick a date and an open slot. Your request waits for our team to confirm.",
  },
  {
    title: "Pay once confirmed",
    description:
      "Pay securely online from your dashboard, then just arrive and relax.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          How it works
        </p>
        <h2 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-[38px]">
          From request to relaxed in three steps
        </h2>

        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-[10px] border border-border/70 bg-card p-6"
            >
              <span className="grid size-9 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-brand dark:bg-brand/15">
                {index + 1}
              </span>
              <h3 className="mt-7 font-display text-[19px] leading-snug font-semibold tracking-tight text-card-foreground">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="relative isolate mt-12 overflow-hidden rounded-2xl sm:mt-14">
          <Image
            src={howItWorksImage}
            alt=""
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-black/75 via-black/55 to-black/45"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-6 px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-[34px]">
                Ready for your next visit?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                Create a free account to track every request, see confirmations
                and pay in one place.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/sign-up"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-lg bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
                )}
              >
                Sign up free
              </Link>
              <Link
                href="/browse-services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-lg border-transparent bg-white px-6 text-sm font-semibold text-neutral-900 shadow-sm hover:bg-white/90 hover:text-neutral-900"
                )}
              >
                Browse services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
