import { API_BASE_URL } from "@/lib/api/config"
import { authFetch } from "@/lib/server"
import type { User } from "@/types/user"

/** A user document exactly as the API returns it. */
type ApiUser = {
  _id: string
  name: string
  email: string
  phone?: string
  role: string
  isBlocked?: boolean
  createdAt: string
}

/** Fetches every registered account. */
export async function getUsers(): Promise<User[]> {
  let response: Response

  try {
    response = await authFetch(`${API_BASE_URL}/users`, {
      cache: "no-store",
    })
  } catch {
    throw new Error(
      "Could not reach the users API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not load users. Please try again.")
  }

  const users = (await response.json()) as ApiUser[]

  return users.map((user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone ?? "",
    role: user.role,
    isBlocked: user.isBlocked ?? false,
    joinedAt: user.createdAt,
  }))
}


export async function getTotalUsers(): Promise<number> {
  const res = await authFetch(`${API_BASE_URL}/users/count`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch total users");

  const data = await res.json();
  return data.totalUsers;
}