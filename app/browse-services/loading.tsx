import { Skeleton } from "@/components/ui/skeleton"

export default function BrowseServicesLoading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading services"
      className="bg-background py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-3 h-11 w-80 max-w-full" />
        <Skeleton className="mt-3 h-4 w-full max-w-md" />

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
          <Skeleton className="h-11 min-w-0 flex-1" />
          <Skeleton className="h-11 w-full lg:w-55" />
          <Skeleton className="h-11 w-full lg:w-57" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[10px] border border-border/70 bg-card"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="p-3.5">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="mt-3 h-5 w-4/5" />
                <Skeleton className="mt-2 h-4 w-full" />
                <Skeleton className="mt-4 h-4 w-2/3" />
                <Skeleton className="mt-3 h-9 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
