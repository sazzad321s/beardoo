import type { Metadata } from "next"

import { TransactionsView } from "@/components/dashboard/transactions-view"
import {
  getTotalCollectedAmount,
  getTransactions,
} from "@/lib/api/transactions"
import type { Transaction } from "@/types/transaction"

export const metadata: Metadata = {
  title: "Transactions — Beardoo",
  description:
    "Successful payments, recorded from verified Stripe confirmations.",
}

export default async function TransactionsPage() {
  let transactions: Transaction[] = []
  let totalCollected = 0
  let error: string | null = null

  try {
    const [loadedTransactions, loadedTotalCollected] = await Promise.all([
      getTransactions(),
      getTotalCollectedAmount(),
    ])
    transactions = loadedTransactions
    totalCollected = loadedTotalCollected
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load transactions. Please try again."
  }

  return (
    <TransactionsView
      transactions={transactions}
      totalCollected={totalCollected}
      error={error}
    />
  )
}
