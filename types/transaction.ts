import type { PaymentStatus } from "./appointment"

/** A verified Stripe payment recorded after checkout completes. */
export type Transaction = {
  id: string
  sessionId: string
  paymentStatus: PaymentStatus
  customerName: string
  customerEmail: string
  serviceName: string
  appointmentDate: string
  amount: number
  currency: string
  paymentDate: string
}
