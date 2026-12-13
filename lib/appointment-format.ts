/** Formats a price in BDT, e.g. `BDT 6,500`. */
export function formatPrice(price: number) {
  return `BDT ${price.toLocaleString("en-US")}`
}

/** Turns an `YYYY-MM-DD` value into a readable date such as “19 Dec 2026”. */
export function formatAppointmentDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

/** Splits an ISO timestamp into a short date and time for the Requested column. */
export function formatRequestedAt(value: string) {
  const requestedAt = new Date(value)

  return {
    date: requestedAt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: requestedAt.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }
}
