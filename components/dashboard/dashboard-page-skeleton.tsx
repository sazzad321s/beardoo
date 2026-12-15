import { Skeleton } from "@/components/ui/skeleton"

/**
 * Loading placeholder for dashboard pages while their server data loads.
 * It renders inside the dashboard layout, so the sidebar stays visible.
 */
export function DashboardPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard page">
      <div className="space-y-3">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="h-9 w-64 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border/70 bg-card p-5 shadow-sm"
          >
            <Skeleton className="size-9 rounded-lg" />
            <Skeleton className="mt-4 h-8 w-16" />
            <Skeleton className="mt-2 h-4 w-32" />
            <Skeleton className="mt-1.5 h-3 w-24" />
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-3 rounded-xl border border-border/70 bg-card p-4 shadow-sm">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton className="size-9 shrink-0 rounded-lg" />
            <Skeleton className="h-3.5 flex-1" />
            <Skeleton className="h-7 w-16 shrink-0 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  )
}
