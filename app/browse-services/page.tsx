import type { Metadata } from "next"

import { BrowseServicesView } from "@/components/browse-services-view"
import { getServices } from "@/lib/api/services"
import type { Service } from "@/types/service"

export const metadata: Metadata = {
  title: "Browse services — Beardoo",
  description:
    "Explore every salon service Beardoo offers, compare prices and durations, and request the time that suits you.",
}

const isActive = (service: Service) => service.status === "active"

type BrowseServicesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "")
}

export default async function BrowseServicesPage({
  searchParams,
}: BrowseServicesPageProps) {
  const params = await searchParams
  const search = firstValue(params.search).trim()
  const category = firstValue(params.category)
  const sort = firstValue(params.sort)

  // Only send filters the API understands, so the URL stays clean.
  const query = new URLSearchParams()
  if (search) query.set("search", search)
  if (category) query.set("category", category)
  if (sort === "high-to-low" || sort === "low-to-high") {
    query.set("sort", sort)
  }

  let services: Service[] = []
  let categories: string[] = []
  let totalServices = 0
  let loadFailed = false

  try {
    const [allServices, filteredServices] = await Promise.all([
      getServices(),
      query.size > 0 ? getServices(query.toString()) : Promise.resolve(null),
    ])

    const activeServices = allServices.filter(isActive)

    services = filteredServices ? filteredServices.filter(isActive) : activeServices
    totalServices = activeServices.length
    categories = Array.from(
      new Set(activeServices.map((service) => service.category))
    ).sort()
  } catch (error) {
    console.error("Failed to load services:", error)
    loadFailed = true
  }

  return (
    <BrowseServicesView
      services={services}
      categories={categories}
      totalServices={totalServices}
      loadFailed={loadFailed}
    />
  )
}
