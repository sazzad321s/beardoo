/** Details of the signed-in customer attached to an appointment request. */
export type AppointmentCustomer = {
  id: string
  name: string
  email: string
  /** Empty string when the customer has not added a phone number yet. */
  phone: string
}

export const APPOINTMENT_STATUSES = [
  "pending",
  "confirmed",
  "cancelled",
] as const

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number]

export const PAYMENT_STATUSES = ["unpaid", "paid"] as const

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

/** An appointment request exactly as the API returns it. */
export type Appointment = {
  id: string
  serviceId: string
  serviceName: string
  serviceImage: string
  category: string
  price: number
  durationMinutes: number
  appointmentDate: string
  appointmentTime: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  additionalMessage: string
  status: AppointmentStatus
  paymentStatus: PaymentStatus
  createdAt: string
}

/** Values required to create a pending, unpaid appointment request. */
export type NewAppointmentInput = Omit<
  Appointment,
  "id" | "status" | "paymentStatus" | "createdAt"
>

/** Appointment counts for one customer, returned by the stats API. */
export type AppointmentStats = {
  totalAppointments: number
  pendingAppointments: number
  confirmedAppointments: number
  cancelledAppointments: number
}
