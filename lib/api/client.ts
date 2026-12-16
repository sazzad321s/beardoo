import { API_BASE_URL } from "@/lib/api/config"

/** Fetches a fresh JWT for the signed-in user from our own token route. */
async function getJwt(): Promise<string> {
  const response = await fetch("/api/auth/token", { cache: "no-store" })

  if (!response.ok) {
    throw new Error("You need to sign in to continue.")
  }

  const { token } = (await response.json()) as { token: string }
  return token
}

/** Calls the Beardoo API from the browser with the user's JWT attached. */
export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = await getJwt()
  const headers = new Headers(options.headers)
  headers.set("Authorization", `Bearer ${token}`)

  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  })
}
