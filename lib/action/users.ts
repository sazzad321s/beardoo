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



export async function updateUser(
  id: string,
  data: { name: string; image: string; phone: string }
) {
  const res = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to update user");

  return res.json();
}