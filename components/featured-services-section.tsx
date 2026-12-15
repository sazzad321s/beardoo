import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock, Scissors } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { getServices } from "@/lib/api/services"
import { cn } from "@/lib/utils"
import type { Service } from "@/types/service"

const FEATURED_LIMIT = 6

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

function FeaturedServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[10px] border border-border/70 bg-card transition-colors hover:border-brand/40">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.name}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <span className="grid h-full place-items-center text-muted-foreground">
            <Scissors className="size-7" strokeWidth={1.6} aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="w-fit rounded-md bg-brand-soft px-3 py-1.5 text-[11px] font-medium text-brand">
          {service.category}
        </p>

        <h3 className="mt-3 line-clamp-2 font-display text-[19px] leading-snug font-semibold tracking-tight text-card-foreground">
          {service.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-[13px]">
          <span className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">
            <Clock className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
            {service.durationMinutes} min
          </span>
          <span className="font-semibold text-foreground">
            {formatPrice(service.price)}
          </span>
        </div>

        <Link
          href={`/browse-services/${service.id}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "mt-3 h-9 w-full bg-background text-[13px] font-medium"
          )}
        >
          View details
        </Link>
      </div>
    </article>
  )
}

export async function FeaturedServicesSection() {
  let services: Service[]

  try {
    services = (await getServices()).slice(0, FEATURED_LIMIT)
  } catch {
    services = []
  }

  if (services.length === 0) return null

  return (
    <section className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              Featured
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-[38px]">
              Featured salon services
            </h2>
          </div>
          <Link
            href="/browse-services"
            className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80 focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none"
          >
            View all services
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <FeaturedServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
