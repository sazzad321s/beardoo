import type { Metadata } from "next"

import { ManageUsersView } from "@/components/dashboard/manage-users-view"
import { getUsers } from "@/lib/api/users"
import type { User } from "@/types/user"

export const metadata: Metadata = {
  title: "Manage users — Beardoo",
  description:
    "See registered customers and block accounts that should not book.",
}

export default async function ManageUsersPage() {
  let customers: User[] = []
  let error: string | null = null

  try {
    const users = await getUsers()
    customers = users.filter((user) => user.role === "customer")
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "Could not load users. Please try again."
  }

  return <ManageUsersView initialUsers={customers} error={error} />
}
