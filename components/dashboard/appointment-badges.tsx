import { cn } from "@/lib/utils"
import type { AppointmentStatus, PaymentStatus } from "@/types/appointment"

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  confirmed:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
}

const PAYMENT_STYLES: Record<PaymentStatus, string> = {
  unpaid: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
  paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300",
}

function Pill({ label, className }: { label: string; className: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium capitalize",
        className
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />
      {label}
    </span>
  )
}

export function AppointmentStatusBadge({
  status,
}: {
  status: AppointmentStatus
}) {
  return <Pill label={status} className={STATUS_STYLES[status]} />
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Pill label={status} className={PAYMENT_STYLES[status]} />
}
