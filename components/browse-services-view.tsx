"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Clock, Scissors, Search } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import type { Service } from "@/types/service"

const SORT_FILTERS = [
  { value: "featured", label: "Sort: Featured" },
  { value: "high-to-low", label: "Sort: Price: high to low" },
  { value: "low-to-high", label: "Sort: Price: low to high" },
] as const

const ALL_CATEGORIES = "all"

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

type BrowseServicesViewProps = {
  services: Service[]
  categories: string[]
  totalServices: number
  loadFailed: boolean
}

export function BrowseServicesView({
  services,
  categories,
  totalServices,
  loadFailed,
}: BrowseServicesViewProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = React.useTransition()

  const search = searchParams.get("search") ?? ""
  const category = searchParams.get("category") ?? ALL_CATEGORIES
  const sort = searchParams.get("sort") ?? "featured"
  const [searchInput, setSearchInput] = React.useState(search)
  const [committedSearch, setCommittedSearch] = React.useState(search)

  // Keep the input in sync when the URL changes from outside (back/forward).
  if (search !== committedSearch) {
    setCommittedSearch(search)
    setSearchInput(search)
  }

  function navigate(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())

    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "" || value === ALL_CATEGORIES) {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    }

    const query = params.toString()
    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      })
    })
  }

  // Wait for a short pause in typing before asking the server for results.
  React.useEffect(() => {
    const term = searchInput.trim()
    if (term === search) return

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())

      if (term) params.set("search", term)
      else params.delete("search")

      const query = params.toString()
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, {
          scroll: false,
        })
      })
    }, 350)

    return () => clearTimeout(timer)
  }, [searchInput, search, searchParams, pathname, router])

  const sortLabel =
    SORT_FILTERS.find((option) => option.value === sort)?.label ??
    SORT_FILTERS[0].label

  return (
    <section className="bg-background py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          Services
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-foreground sm:text-[44px]">
          Browse services
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          Every service here can be booked. Sign in when you&apos;re ready to
          request a time.
        </p>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by service name"
              aria-label="Search by service name"
              className="h-11 bg-background pl-10 focus-visible:border-brand focus-visible:ring-brand/25"
            />
          </div>

          <Select
            value={category}
            onValueChange={(value) => navigate({ category: value })}
          >
            <SelectTrigger
              aria-label="Filter by category"
              className="h-11 w-full justify-between bg-background px-3 focus-visible:border-brand focus-visible:ring-brand/25 lg:w-55"
            >
              <SelectValue>
                {category === ALL_CATEGORIES ? "All categories" : category}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_CATEGORIES}>All categories</SelectItem>
              {categories.map((serviceCategory) => (
                <SelectItem key={serviceCategory} value={serviceCategory}>
                  {serviceCategory}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sort}
            onValueChange={(value) =>
              navigate({ sort: value === "featured" ? null : value })
            }
          >
            <SelectTrigger
              aria-label="Sort services"
              className="h-11 w-full justify-between bg-background px-3 focus-visible:border-brand focus-visible:ring-brand/25 lg:w-57"
            >
              <SelectValue>{sortLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {SORT_FILTERS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <p className="text-sm whitespace-nowrap text-muted-foreground lg:pl-1">
            {isPending
              ? "Loading services…"
              : `${services.length} of ${totalServices} services`}
          </p>
        </div>

        {loadFailed ? (
          <div className="mt-10 rounded-xl border border-border/70 bg-card px-6 py-12 text-center">
            <p className="text-sm text-destructive">
              Could not load services. Please try again.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => router.refresh()}
              className="mt-3 h-8 rounded-lg px-3 text-xs"
            >
              Try again
            </Button>
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold">
              No services found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {search || category !== ALL_CATEGORIES
                ? "Try a different search or category."
                : "New services will appear here soon."}
            </p>
            {search || category !== ALL_CATEGORIES ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchInput("")
                  navigate({ search: null, category: null })
                }}
                className="mt-4 h-8 rounded-lg px-3 text-xs"
              >
                Clear filters
              </Button>
            ) : null}
          </div>
        ) : (
          <ul
            className={cn(
              "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
              isPending && "opacity-60 transition-opacity"
            )}
          >
            {services.map((service) => (
              <li key={service.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-[10px] border border-border/70 bg-card transition-colors hover:border-brand/40">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <span className="grid h-full place-items-center text-muted-foreground">
                        <Scissors
                          className="size-7"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-3.5">
                    <p className="rounded-md bg-brand-soft px-3 py-1.5 text-[11px] font-medium text-brand">
                      {service.category}
                    </p>

                    <h2 className="mt-3 line-clamp-2 font-display text-[19px] leading-snug font-semibold tracking-tight text-card-foreground">
                      {service.name}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-[13px]">
                      <span className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">
                        <Clock
                          className="size-3.5"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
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
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
