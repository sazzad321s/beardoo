import { API_BASE_URL } from "@/lib/api/config"
import { authFetch } from "@/lib/server"
import type { PaymentStatus } from "@/types/appointment"
import type { Transaction } from "@/types/transaction"

/** A transaction document exactly as the API returns it. */
type ApiTransaction = {
  _id: string
  session_id: string
  payment_status: PaymentStatus
  customerName: string
  customerEmail: string
  serviceName: string
  appointmentDate: string
  amount: number
  currency: string
  payment_date: string
}

/** Fetches every verified Stripe payment, newest first. */
export async function getTransactions(): Promise<Transaction[]> {
  let response: Response

  try {
    response = await authFetch(`${API_BASE_URL}/transactions`, {
      cache: "no-store",
    })
  } catch {
    throw new Error(
      "Could not reach the transactions API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load transactions. Please try again.")
  }

  const transactions = (await response.json()) as ApiTransaction[]

  return transactions
    .map((transaction) => ({
      id: transaction._id,
      sessionId: transaction.session_id,
      paymentStatus: transaction.payment_status,
      customerName: transaction.customerName,
      customerEmail: transaction.customerEmail,
      serviceName: transaction.serviceName,
      appointmentDate: transaction.appointmentDate,
      amount: transaction.amount,
      currency: transaction.currency,
      paymentDate: transaction.payment_date,
    }))
    .sort(
      (a, b) =>
        new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
    )
}


/** Response from the total collected amount endpoint. */
type TotalCollectedResponse = {
  totalCollectedAmount: number
}

/** Fetches the total collected amount from verified BDT payments. */
export async function getTotalCollectedAmount(): Promise<number> {
  let response: Response

  try {
    response = await authFetch(`${API_BASE_URL}/transactions/total-collected`, {
      cache: "no-store",
    })
  } catch {
    throw new Error(
      "Could not reach the transactions API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load total collected amount. Please try again.")
  }

  const data = (await response.json()) as TotalCollectedResponse

  return data.totalCollectedAmount
}