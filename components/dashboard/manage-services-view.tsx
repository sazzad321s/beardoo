"use client"

import * as React from "react"
import Image from "next/image"
import { Pencil, Plus, Scissors, Search, Trash2 } from "lucide-react"

import { DeleteServiceDialog } from "@/components/dashboard/delete-service-dialog"
import { ServiceFormDialog } from "@/components/dashboard/service-form-dialog"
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
import { toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import { getServices } from "@/lib/api/services"
import { createService, deleteService, updateService } from "@/lib/action/services"
import type { NewServiceInput, Service, ServiceStatus } from "@/types/service"

function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

type ManageServicesViewProps = {
  initialServices?: Service[]
  initialError?: string | null
}

export function ManageServicesView({
  initialServices = [],
  initialError = null,
}: ManageServicesViewProps) {
  const [services, setServices] = React.useState<Service[]>(initialServices)
  const [isLoading, setIsLoading] = React.useState(false)
  const [loadError, setLoadError] = React.useState<string | null>(initialError)
  const [query, setQuery] = React.useState("")
  const [statusFilter, setStatusFilter] =
    React.useState<"all" | ServiceStatus>("all")
  const [formOpen, setFormOpen] = React.useState(false)
  const [formKey, setFormKey] = React.useState(0)
  const [editingService, setEditingService] = React.useState<Service | null>(
    null
  )
  const [deletingService, setDeletingService] = React.useState<Service | null>(
    null
  )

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

  async function handleDeleteService(service: Service) {
    await deleteService(service)
    setServices((current) => current.filter((s) => s.id !== service.id))
    setDeletingService(null)
    toast.add({
      type: "success",
      title: "Service deleted",
      description: `“${service.name}” is no longer available for booking.`,
    })
  }

  async function reloadServices() {
    setIsLoading(true)
    setLoadError(null)

    try {
      setServices(await getServices())
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Could not load services. Please try again."
      )
    } finally {
      setIsLoading(false)
    }
  }

  function openAddDialog() {
    setEditingService(null)
    setFormKey((key) => key + 1)
    setFormOpen(true)
  }

  function openEditDialog(service: Service) {
    setEditingService(service)
    setFormKey((key) => key + 1)
    setFormOpen(true)
  }

  async function handleSaveService(input: NewServiceInput) {
    if (editingService) {
      const updated = await updateService(editingService, input)
      setServices((current) =>
        current.map((service) =>
          service.id === updated.id ? updated : service
        )
      )
      toast.add({
        type: "success",
        title: "Service updated",
        description: `“${updated.name}” was saved successfully.`,
      })
    } else {
      const created = await createService(input)
      setServices((current) => [created, ...current])
      toast.add({
        type: "success",
        title: "Service added",
        description: `“${created.name}” is now available for booking.`,
      })
    }

    setLoadError(null)
    setFormOpen(false)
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
            onClick={openAddDialog}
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
          {isLoading
            ? "Loading services…"
            : `${filteredServices.length} of ${services.length} services`}
        </p>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border/70 bg-background">
        <Table className="min-w-215">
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
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  Loading services…
                </TableCell>
              </TableRow>
            ) : loadError ? (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center">
                  <p className="text-sm text-destructive">{loadError}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={reloadServices}
                    className="mt-3 h-8 rounded-lg px-3 text-xs"
                  >
                    Try again
                  </Button>
                </TableCell>
              </TableRow>
            ) : filteredServices.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-12 text-center text-sm text-muted-foreground"
                >
                  {services.length === 0
                    ? "No services yet. Click “Add service” to create your first one."
                    : "No services match your search or filter."}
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
                          onClick={() => openEditDialog(service)}
                          className="h-7 w-17 justify-center gap-1.5 px-2 text-xs"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setDeletingService(service)}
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

      <ServiceFormDialog
        key={formKey}
        open={formOpen}
        onOpenChange={setFormOpen}
        service={editingService}
        onSubmit={handleSaveService}
      />

      {deletingService ? (
        <DeleteServiceDialog
          service={deletingService}
          onOpenChange={(open) => {
            if (!open) setDeletingService(null)
          }}
          onConfirm={handleDeleteService}
        />
      ) : null}
    </>
  )
}
