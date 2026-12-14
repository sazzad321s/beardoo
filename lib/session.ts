import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"

export const getServerSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  })
})

export async function requireUser() {
  const session = await getServerSession()

  if (!session?.user) {
    redirect("/sign-in")
  }

  if (session.user.isBlocked) {
    redirect("/sign-in?blocked=1")
  }

  return session
}
