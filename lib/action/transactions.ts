import { API_BASE_URL } from "../api/config";
import { authFetch } from "@/lib/server";

type VerifyPaymentResponse = {
  success: boolean;
  message: string;
  result?: unknown;
  updateResult?: unknown;
};

export async function verifyCheckoutPayment(
  sessionId: string
): Promise<VerifyPaymentResponse> {
  if (!sessionId) {
    throw new Error("Session ID is required");
  }

  const response = await authFetch(
    `${API_BASE_URL}/payments/checkout-verify`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId }),
      cache: "no-store",
    }
  );

  const data: VerifyPaymentResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Payment verification failed");
  }

  return data;
}
