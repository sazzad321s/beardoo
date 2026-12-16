import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { signJwt } from "@/lib/jwt"

/** Returns a fresh JWT for the signed-in user, or 401 when there is no session. */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 })
  }

  const token = await signJwt(session.user)

  return Response.json({ token })
}
