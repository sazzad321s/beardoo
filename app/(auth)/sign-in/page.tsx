import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth-shell"
import { SignInForm } from "@/components/sign-in-form"
import { BLOCKED_ACCOUNT_MESSAGE } from "@/lib/auth"
import { getServerSession } from "@/lib/session"

import signInImage from "@/public/sign-in-side.avif"

export const metadata: Metadata = {
  title: "Sign in — Beardoo",
  description:
    "Sign in to your Beardoo account to track requests, see confirmations and pay for your visit.",
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ blocked?: string; error_description?: string }>
}) {
  const [params, session] = await Promise.all([searchParams, getServerSession()])

  if (session?.user && !session.user.isBlocked) redirect("/")

  const notice = params.blocked
    ? BLOCKED_ACCOUNT_MESSAGE
    : params.error_description

  return (
    <AuthShell
      image={signInImage}
      imageAlt="Beardoo salon interior with styling chairs and mirrors"
      title="Welcome back to your chair."
      description="Track your requests, see confirmations and pay for your visit in one place."
    >
      <SignInForm notice={notice} />
    </AuthShell>
  )
}
