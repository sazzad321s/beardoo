import { Skeleton } from "@/components/ui/skeleton"

export default function ServiceDetailsLoading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading service details"
      className="bg-background py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Skeleton className="h-3 w-56 max-w-full" />

        <div className="mt-6 grid gap-7 lg:grid-cols-2 lg:gap-8">
          <Skeleton className="aspect-[4/3] w-full rounded-xl" />

          <div>
            <Skeleton className="h-6 w-24" />
            <Skeleton className="mt-4 h-10 w-4/5" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-11/12" />

            <div className="mt-5 grid grid-cols-3 gap-2">
              <Skeleton className="h-14 rounded-md" />
              <Skeleton className="h-14 rounded-md" />
              <Skeleton className="h-14 rounded-md" />
            </div>

            <Skeleton className="mt-6 h-56 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
