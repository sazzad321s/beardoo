import { cn } from "@/lib/utils"
import type { Appointment } from "@/types/appointment"

type AppointmentFiltersProps = {
  appointments: Appointment[]
  className?: string
}

/** Display-only status filters with counts. */
export function AppointmentFilters({
  appointments,
  className,
}: AppointmentFiltersProps) {
  const filters = [
    { label: "All", count: appointments.length, active: true },
    {
      label: "Pending",
      count: appointments.filter(({ status }) => status === "pending").length,
      active: false,
    },
    {
      label: "Confirmed",
      count: appointments.filter(({ status }) => status === "confirmed")
        .length,
      active: false,
    },
    {
      label: "Cancelled",
      count: appointments.filter(({ status }) => status === "cancelled")
        .length,
      active: false,
    },
  ]

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {filters.map((filter) => (
        <button
          key={filter.label}
          type="button"
          aria-pressed={filter.active}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            filter.active
              ? "border-transparent bg-foreground text-background"
              : "border-border bg-background text-foreground hover:bg-muted"
          )}
        >
          {filter.label}
          <span
            className={cn(
              "text-[11px]",
              filter.active ? "text-background/70" : "text-muted-foreground"
            )}
          >
            {filter.count}
          </span>
        </button>
      ))}
    </div>
  )
}
