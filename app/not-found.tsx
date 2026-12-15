import type { Metadata } from "next"
import Link from "next/link"
import { Scissors } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Page not found — Beardoo",
  description: "The page you are looking for does not exist.",
}

export default function NotFound() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-2xl px-4 text-center sm:px-6">
        <span className="mx-auto grid size-12 place-items-center rounded-xl bg-brand-soft text-brand dark:bg-brand/20 dark:text-[#f4b8cb]">
          <Scissors className="size-5" strokeWidth={1.7} aria-hidden="true" />
        </span>

        <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          404 — Page not found
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight sm:text-[44px]">
          This page isn&apos;t on the menu
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for may have moved or no longer exists.
          Let&apos;s get you back to something you can book.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-9 rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
            )}
          >
            Back to home
          </Link>
          <Link
            href="/browse-services"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-9 rounded-lg px-4 text-sm font-semibold"
            )}
          >
            Browse services
          </Link>
        </div>
      </div>
    </section>
  )
}
