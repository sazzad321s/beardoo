import { PaymentBadge } from "@/components/dashboard/appointment-badges"
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { StripeReference } from "@/components/dashboard/stripe-reference"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatPrice } from "@/lib/appointment-format"
import { cn } from "@/lib/utils"
import type { Transaction } from "@/types/transaction"

const CURRENCY = "BDT"

const TABLE_HEAD_CLASS =
  "h-11 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function formatDateTime(value: string) {
  const date = new Date(value)

  return `${date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}, ${date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })}`
}

function CustomerCell({ transaction }: { transaction: Transaction }) {
  return (
    <div className="min-w-0">
      <p className="text-[13px] font-semibold text-foreground">
        {transaction.customerName}
      </p>
      <p className="mt-0.5 max-w-44 truncate text-[11px] text-muted-foreground">
        {transaction.customerEmail}
      </p>
    </div>
  )
}

function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-background">
      <Table className="min-w-275">
        <TableHeader>
          <TableRow className="border-border/70 bg-muted/40 hover:bg-muted/40">
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[17%] pl-4")}>
              Customer
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[16%]")}>
              Related service
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[12%]")}>
              Appointment date
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[10%]")}>
              Amount
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[8%]")}>
              Currency
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[17%]")}>
              Stripe reference
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[9%]")}>
              Payment
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[11%] pr-4")}>
              Transaction date
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-12 text-center text-sm text-muted-foreground"
              >
                No transactions recorded yet.
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction) => (
              <TableRow key={transaction.id} className="border-border/70">
                <TableCell className="py-3.5 pl-4">
                  <CustomerCell transaction={transaction} />
                </TableCell>
                <TableCell className="py-3.5 whitespace-normal">
                  <p className="line-clamp-2 text-[13px] leading-snug font-medium text-foreground">
                    {transaction.serviceName}
                  </p>
                </TableCell>
                <TableCell className="py-3.5 text-xs text-foreground">
                  {formatDate(transaction.appointmentDate)}
                </TableCell>
                <TableCell className="py-3.5 text-[13px] font-semibold text-foreground">
                  {formatPrice(transaction.amount)}
                </TableCell>
                <TableCell className="py-3.5 text-xs text-muted-foreground">
                  {transaction.currency.toUpperCase()}
                </TableCell>
                <TableCell className="py-3.5">
                  <StripeReference value={transaction.sessionId} />
                </TableCell>
                <TableCell className="py-3.5">
                  <PaymentBadge status={transaction.paymentStatus} />
                </TableCell>
                <TableCell className="py-3.5 pr-4 text-[11px] text-muted-foreground">
                  {formatDateTime(transaction.paymentDate)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

type TransactionsViewProps = {
  transactions: Transaction[]
  totalCollected: number
  error: string | null
}

export function TransactionsView({
  transactions,
  totalCollected,
  error,
}: TransactionsViewProps) {
  const summaryCards = [
    { label: "Total collected", value: formatPrice(totalCollected) },
    {
      label: "Successful payments",
      value: transactions.length.toLocaleString("en-US"),
    },
    { label: "Currency", value: CURRENCY },
  ]

  return (
    <>
      <DashboardPageHeader
        eyebrow="Admin dashboard"
        title="Transactions"
        description="Successful payments, recorded from verified Stripe confirmations."
      />

      {error ? (
        <div
          role="alert"
          className="mt-7 rounded-xl border border-destructive/20 bg-destructive/5 p-6"
        >
          <p className="text-sm font-semibold text-destructive">
            Could not load transactions.
          </p>
          <p className="mt-1 text-sm text-destructive/80">{error}</p>
        </div>
      ) : (
        <>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-border/70 bg-card px-5 py-4 shadow-sm"
              >
                <p className="text-[11px] text-muted-foreground">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Payment records are written only when Stripe confirms a payment.
            They can&apos;t be edited or marked as paid here.
          </p>

          <TransactionTable transactions={transactions} />
        </>
      )}
    </>
  )
}
