/** A registered account as returned by the users API. */
export type User = {
  id: string
  name: string
  email: string
  phone: string
  role: string
  isBlocked: boolean
  joinedAt: string
}
