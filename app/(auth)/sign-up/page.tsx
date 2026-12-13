import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth-shell"
import { SignUpForm } from "@/components/sign-up-form"
import { getServerSession } from "@/lib/session"

import signUpImage from "@/public/sign-up-side.avif"

export const metadata: Metadata = {
  title: "Create your account — Beardoo",
  description:
    "Create a free Beardoo customer account to request appointments, follow their status and pay securely.",
}

export default async function SignUpPage() {
  const session = await getServerSession()

  if (session?.user) redirect("/")

  return (
    <AuthShell
      image={signUpImage}
      imageAlt="Beardoo salon interior with the front desk and product shelves"
      title="Your salon visits, organised."
      description="Create a free customer account to request appointments, follow their status and pay securely."
    >
      <SignUpForm />
    </AuthShell>
  )
}
