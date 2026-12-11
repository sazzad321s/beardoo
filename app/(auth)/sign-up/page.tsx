import type { Metadata } from "next"

import { AuthShell } from "@/components/auth-shell"
import { SignUpForm } from "@/components/sign-up-form"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

import signUpImage from "@/public/sign-up-side.avif"

export const metadata: Metadata = {
  title: "Create your account — Beardoo",
  description:
    "Create a free Beardoo customer account to request appointments, follow their status and pay securely.",
}

export default function SignUpPage() {
  return (
    <>
      <SiteHeader />
      <AuthShell
        image={signUpImage}
        imageAlt="Beardoo salon interior with the front desk and product shelves"
        title="Your salon visits, organised."
        description="Create a free customer account to request appointments, follow their status and pay securely."
      >
        <SignUpForm />
      </AuthShell>
      <SiteFooter />
    </>
  )
}
