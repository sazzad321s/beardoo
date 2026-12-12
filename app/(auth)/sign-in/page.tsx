import type { Metadata } from "next"

import { AuthShell } from "@/components/auth-shell"
import { SignInForm } from "@/components/sign-in-form"

import signInImage from "@/public/sign-in-side.avif"

export const metadata: Metadata = {
  title: "Sign in — Beardoo",
  description:
    "Sign in to your Beardoo account to track requests, see confirmations and pay for your visit.",
}

export default function SignInPage() {
  return (
    <AuthShell
      image={signInImage}
      imageAlt="Beardoo salon interior with styling chairs and mirrors"
      title="Welcome back to your chair."
      description="Track your requests, see confirmations and pay for your visit in one place."
    >
      <SignInForm />
    </AuthShell>
  )
}
