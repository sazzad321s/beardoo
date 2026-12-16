import { SignJWT } from "jose"

const TOKEN_TTL = "1h"

type JwtUser = {
  id: string
  email: string
  role?: string | null
}

function getSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error("JWT_SECRET is not set")
  }
  return new TextEncoder().encode(secret)
}

/** Signs a short-lived JWT for the given user. Only runs on the server. */
export async function signJwt(user: JwtUser): Promise<string> {
  return new SignJWT({ email: user.email, role: user.role ?? "customer" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(getSecret())
}
