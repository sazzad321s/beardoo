import { NextResponse } from "next/server"
import { headers } from "next/headers"

import { getAppointmentById } from "@/lib/api/appointments"
import { auth } from "@/lib/auth"
import { stripe } from "@/lib/stripe"
import { getUserSession } from "@/lib/server"

export async function POST(request: Request) {
  const userSession = await getUserSession()
  const headersList = await headers()
  const origin = headersList.get("origin") ?? new URL(request.url).origin

  try {
    const session = await auth.api.getSession({ headers: headersList })
    const formData = await request.formData()
    const appointmentId = String(formData.get("appointmentId") ?? "")

    if (!session?.user || !appointmentId) {
      return NextResponse.redirect(`${origin}/`, 303)
    }

    const appointment = await getAppointmentById(appointmentId).catch(
      () => null
    )

    if (
      !appointment ||
      appointment.userEmail !== session.user.email ||
      appointment.status !== "confirmed" ||
      appointment.paymentStatus !== "unpaid" ||
      appointment.price <= 0
    ) {
      return NextResponse.redirect(`${origin}/`, 303)
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "bdt",
            unit_amount: Math.round(appointment.price * 100),
            product_data: {
              name: appointment.serviceName,
            },
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: userSession?.user?.email,
      metadata: {
        userId: userSession?.user?.id as string,
        appointmentId: appointmentId as string,
      },

      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: "Beardoo_Checkout001",
    })

    return NextResponse.redirect(checkoutSession.url as string, 303)
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err))
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
