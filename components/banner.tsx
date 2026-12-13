import Image from "next/image"
import Link from "next/link"

import bannerImage from "@/public/banner.avif"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function Banner() {
  return (
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-black lg:min-h-[540px]">
      <Image
        src={bannerImage}
        alt="The Beardoo salon interior with styling chairs, mirrors and warm lighting"
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className="object-cover"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-white/85 uppercase">
          <span
            className="h-0.5 w-4 shrink-0 rounded-full bg-brand"
            aria-hidden="true"
          />
          Hair · Skin · Makeup · Spa
        </p>

        <h1 className="mt-5 font-display text-3xl leading-[1.12] font-semibold tracking-tight text-white sm:text-[40px] lg:text-[44px]">
          Your next look,
          <br />
          booked in a few taps.
        </h1>

        <p className="mt-5 max-w-[660px] text-base leading-relaxed text-white/85 sm:text-[17px]">
          Browse our services, pick a time that suits you and send your
          request. We confirm it, then you pay securely online.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/browse-services"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-lg bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
            )}
          >
            Explore Salon Services
          </Link>
          <Link
            href="/sign-up"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-lg border-transparent bg-white px-6 text-sm font-semibold text-neutral-900 shadow-sm hover:bg-white/90 hover:text-neutral-900 dark:bg-white dark:text-neutral-900 dark:hover:bg-white/90"
            )}
          >
            Create an account
          </Link>
        </div>
      </div>
    </section>
  )
}
