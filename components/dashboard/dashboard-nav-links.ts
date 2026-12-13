import {
  CalendarDays,
  LayoutGrid,
  ReceiptText,
  Scissors,
  UserRound,
  Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import type { UserRole } from "@/lib/roles"

export type DashboardNavItem = {
  href: string
  label: string
  icon: LucideIcon
  exact?: boolean
}

type DashboardNavConfig = {
  title: string
  items: DashboardNavItem[]
}

export const dashboardNav: Record<UserRole, DashboardNavConfig> = {
  admin: {
    title: "Administration",
    items: [
      {
        href: "/dashboard/admin",
        label: "Overview",
        icon: LayoutGrid,
        exact: true,
      },
      {
        href: "/dashboard/admin/manage-services",
        label: "Manage Services",
        icon: Scissors,
      },
      {
        href: "/dashboard/admin/manage-appointments",
        label: "Manage Appointments",
        icon: CalendarDays,
      },
      {
        href: "/dashboard/admin/manage-users",
        label: "Manage Users",
        icon: Users,
      },
      {
        href: "/dashboard/admin/transactions",
        label: "Transactions",
        icon: ReceiptText,
      },
      {
        href: "/dashboard/admin/profile",
        label: "My Profile",
        icon: UserRound,
      },
    ],
  },
  customer: {
    title: "My Account",
    items: [
      {
        href: "/dashboard/customer",
        label: "Overview",
        icon: LayoutGrid,
        exact: true,
      },
      {
        href: "/dashboard/customer/my-appointments",
        label: "My Appointments",
        icon: CalendarDays,
      },
      {
        href: "/dashboard/customer/profile",
        label: "My Profile",
        icon: UserRound,
      },
    ],
  },
}
