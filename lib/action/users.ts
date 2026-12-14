import { API_BASE_URL } from "@/lib/api/config"

/** Blocks or unblocks a customer account. */
export async function updateUserBlockStatus(
  id: string,
  isBlocked: boolean
): Promise<void> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/users/${id}/block`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isBlocked }),
    })
  } catch {
    throw new Error(
      "Could not reach the users API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not update the customer. Please try again.")
  }
}

export type UpdateUserInput = {
  name: string
  image: string
  phone: string
}

/** Updates the editable profile fields for a user. */
export async function updateUser(
  id: string,
  data: UpdateUserInput
): Promise<void> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error(
      "Could not reach the users API. Please check your connection and try again."
    )
  }

  if (!response.ok) {
    throw new Error("Could not update your profile. Please try again.")
  }
}
