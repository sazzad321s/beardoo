export type UserRole = "admin" | "customer"

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrator",
  customer: "Customer",
}

export function normalizeRole(role: unknown): UserRole {
  return role === "admin" ? "admin" : "customer"
}

export function getDashboardPath(role: UserRole) {
  return role === "admin" ? "/dashboard/admin" : "/dashboard/customer"
}

export function getProfilePath(role: UserRole) {
  return role === "admin"
    ? "/dashboard/admin/profile"
    : "/dashboard/customer/profile"
}
