import { cn } from "@/lib/utils"

/** Shows whether an account is allowed to sign in. */
export function AccountBadge({ isBlocked }: { isBlocked: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium",
        isBlocked
          ? "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300"
          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300"
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />
      {isBlocked ? "Blocked" : "Active"}
    </span>
  )
}
