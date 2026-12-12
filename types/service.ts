export const SERVICE_CATEGORIES = [
  "Haircut & Styling",
  "Hair Coloring",
  "Hair Treatment",
  "Facial & Skincare",
  "Makeup",
  "Manicure & Pedicure",
  "Spa & Massage",
] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export type ServiceStatus = "active" | "inactive"

export const SERVICE_STATUSES: { value: ServiceStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
]

export type Service = {
  id: string
  name: string
  category: ServiceCategory
  description: string
  /** Price in BDT. */
  price: number
  durationMinutes: number
  status: ServiceStatus
  /** Public image URL from the services API. */
  image: string | null
  /** ISO timestamp, set by the API when the service is created. */
  createdAt: string
}

/** Values collected by the add-service form, before the API assigns an id and createdAt. */
export type NewServiceInput = Omit<Service, "id" | "image" | "createdAt"> & {
  image: File | null
}
