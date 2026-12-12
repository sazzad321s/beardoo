"use client"

import * as React from "react"
import Image from "next/image"
import { Pencil, Plus, Scissors, Search, Trash2 } from "lucide-react"

import { AddServiceDialog } from "@/components/dashboard/add-service-dialog"
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import type { NewServiceInput, Service, ServiceStatus } from "@/types/service"

/** Temporary demo data — replace with services fetched from the API. */
const initialServices: Service[] = [
  {
    id: "svc-1",
    name: "Signature Haircut & Blow-dry",
    category: "Haircut & Styling",
    description:
      "A tailored cut shaped around your face and hair type, finished with a blow-dry.",
    price: 1200,
    durationMinutes: 60,
    status: "active",
    image: "/banner.avif",
    createdAt: "2026-11-02T09:15:00.000Z",
  },
  {
    id: "svc-2",
    name: "Balayage Colour",
    category: "Hair Coloring",
    description:
      "Hand-painted highlights that grow out softly. Includes a toner and gloss.",
    price: 6500,
    durationMinutes: 180,
    status: "active",
    image: "/sign-in-side.avif",
    createdAt: "2026-11-04T11:40:00.000Z",
  },
  {
    id: "svc-3",
    name: "Keratin Smoothing Treatment",
    category: "Hair Treatment",
    description:
      "Smooths frizz and adds shine for up to three months. Ideal for dry hair.",
    price: 5500,
    durationMinutes: 150,
    status: "active",
    image: "/sign-up-side.avif",
    createdAt: "2026-11-06T14:05:00.000Z",
  },
  {
    id: "svc-4",
    name: "Deep Cleansing Facial",
    category: "Facial & Skincare",
    description:
      "Deep cleanse, gentle exfoliation and a hydrating mask, tailored to your skin.",
    price: 2200,
    durationMinutes: 60,
    status: "active",
    image: "/How_it_works.avif",
    createdAt: "2026-11-08T10:20:00.000Z",
  },
  {
    id: "svc-5",
    name: "Gel Nail Art",
    category: "Manicure & Pedicure",
    description:
      "Long-lasting gel colour with hand-painted nail art of your choice.",
    price: 1800,
    durationMinutes: 75,
    status: "inactive",
    image: "/banner.avif",
    createdAt: "2026-11-10T16:45:00.000Z",
  },
  {
    id: "svc-6",
    name: "Bridal Makeup",
    category: "Makeup",
    description:
      "A full bridal look with a trial-ready finish that lasts through the day.",
    price: 8500,
    durationMinutes: 120,
    status: "active",
    image: "/sign-up-side.avif",
    createdAt: "2026-11-12T08:30:00.000Z",
  },
  {
    id: "svc-7",
    name: "Relaxing Swedish Massage",
    category: "Spa & Massage",
    description:
      "A gentle full-body massage with warm oils to release tension and stress.",
    price: 3500,
    durationMinutes: 60,
    status: "active",
    image: "/sign-in-side.avif",
    createdAt: "2026-11-14T12:00:00.000Z",
  },
  {
    id: "svc-8",
    name: "Blow-dry & Styling",
    category: "Haircut & Styling",
    description:
      "A quick wash and blow-dry with a smooth, long-lasting finish.",
    price: 900,
    durationMinutes: 30,
    status: "inactive",
    image: "/How_it_works.avif",
    createdAt: "2026-11-16T15:10:00.000Z",
  },
  {
    id: "svc-9",
    name: "Root Touch-up",
    category: "Hair Coloring",
    description:
      "Colour refresh for regrowth, matched precisely to your existing shade.",
    price: 2800,
    durationMinutes: 60,
    status: "active",
    image: "/banner.avif",
    createdAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: "svc-10",
    name: "Scalp Detox Treatment",
    category: "Hair Treatment",
    description:
      "A clarifying scalp treatment that removes build-up and restores balance.",
    price: 2400,
    durationMinutes: 45,
    status: "inactive",
    image: "/sign-in-side.avif",
    createdAt: "2026-11-20T13:25:00.000Z",
  },
]

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

export function ManageServicesView() {
  const [services, setServices] = React.useState<Service[]>(initialServices)
  const [query, setQuery] = React.useState("")
  const [statusFilter, setStatusFilter] =
    React.useState<"all" | ServiceStatus>("all")
  const [addOpen, setAddOpen] = React.useState(false)

  const searchTerm = query.trim().toLowerCase()
  const filteredServices = services.filter((service) => {
    const matchesQuery =
      searchTerm.length === 0 ||
      service.name.toLowerCase().includes(searchTerm) ||
      service.category.toLowerCase().includes(searchTerm)
    const matchesStatus =
      statusFilter === "all" || service.status === statusFilter

    return matchesQuery && matchesStatus
  })

  function toggleStatus(id: string) {
    setServices((current) =>
      current.map((service) =>
        service.id === id
          ? {
              ...service,
              status: service.status === "active" ? "inactive" : "active",
            }
          : service
      )
    )
  }

  function handleAddService(input: NewServiceInput) {
    // TODO: replace this local insert with a POST to the services API.
    const service: Service = {
      ...input,
      id: crypto.randomUUID(),
      image: input.image ? URL.createObjectURL(input.image) : null,
      createdAt: new Date().toISOString(),
    }

    setServices((current) => [service, ...current])
    setAddOpen(false)
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Admin dashboard"
        title="Manage services"
        description="Add, update, pause or remove the services customers can book."
        actions={
          <Button
            type="button"
            onClick={() => setAddOpen(true)}
            className="h-10 gap-2 rounded-lg bg-brand px-4 font-semibold text-brand-foreground hover:bg-brand/90"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add service
          </Button>
        }
      />

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search services"
            aria-label="Search services"
            className="h-10 bg-background pl-9"
          />
        </div>

        <Select
          value={statusFilter}
          onValueChange={(value) =>
            setStatusFilter(value as "all" | ServiceStatus)
          }
        >
          <SelectTrigger
            aria-label="Filter by status"
            className="h-10 w-full justify-between bg-background px-3 sm:w-50"
          >
            <SelectValue>
              {statusFilter === "all"
                ? "All statuses"
                : statusFilter === "active"
                  ? "Active"
                  : "Inactive"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <p className="text-sm whitespace-nowrap text-muted-foreground">
          {filteredServices.length} of {services.length} services
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border/70 bg-background">
        <Table className="min-w-[860px]">
          <TableHeader>
            <TableRow className="border-border/70 bg-muted/40 hover:bg-muted/40">
              <TableHead className="h-11 w-[32%] pl-4 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Service
              </TableHead>
              <TableHead className="h-11 w-[16%] text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Category
              </TableHead>
              <TableHead className="h-11 w-[11%] text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Price
              </TableHead>
              <TableHead className="h-11 w-[11%] text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Duration
              </TableHead>
              <TableHead className="h-11 w-[14%] text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Status
              </TableHead>
              <TableHead className="h-11 pr-4 text-right text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredServices.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  No services match your search.
                </TableCell>
              </TableRow>
            ) : (
              filteredServices.map((service) => {
                const isActive = service.status === "active"

                return (
                  <TableRow
                    key={service.id}
                    className="border-border/70 align-middle"
                  >
                    <TableCell className="py-3 pl-4">
                      <div className="flex items-center gap-3">
                        <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
                          {service.image ? (
                            <Image
                              src={service.image}
                              alt=""
                              fill
                              unoptimized
                              sizes="48px"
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
                          <p className="text-sm font-semibold text-foreground">
                            {service.name}
                          </p>
                          <p className="mt-0.5 line-clamp-2 max-w-70 text-xs leading-relaxed whitespace-normal text-muted-foreground">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-[13px] whitespace-normal text-muted-foreground">
                      {service.category}
                    </TableCell>

                    <TableCell className="text-[13px] text-foreground/80">
                      {formatPrice(service.price)}
                    </TableCell>

                    <TableCell className="text-[13px] text-foreground/80">
                      {service.durationMinutes} min
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Switch
                          checked={isActive}
                          onCheckedChange={() => toggleStatus(service.id)}
                          aria-label={`Set ${service.name} ${
                            isActive ? "inactive" : "active"
                          }`}
                          className="data-checked:bg-emerald-600 dark:data-checked:bg-emerald-500"
                        />
                        <span
                          className={cn(
                            "text-[13px]",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground"
                          )}
                        >
                          {isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="pr-4">
                      <div className="flex flex-col items-end gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 w-17 justify-center gap-1.5 px-2 text-xs"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 w-17 justify-center gap-1.5 px-2 text-xs text-destructive hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      <AddServiceDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAddService}
      />
    </>
  )
}
