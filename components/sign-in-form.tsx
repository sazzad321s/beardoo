"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GoogleIcon } from "@/components/google-icon"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"



export function SignInForm({ notice }: { notice?: string }) {
  const [showPassword, setShowPassword] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const formData = new FormData(event.currentTarget)

    const { error } = await authClient.signIn.email({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      rememberMe: true,
      callbackURL: "/",
    })

    if (error) {
      setError(error.message ?? "Could not sign in. Please try again.")
      return
    }

    router.push("/")
  }

  const handleGoogleSignIn = async () => {
    setError(null)
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    })

    if (error) {
      setError(error.message ?? "Could not sign in. Please try again.")
    }
  }

  return (
    <>
      <h1 className="font-display text-[32px] leading-tight font-semibold tracking-tight">
        Sign in
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Use the email and password you registered with.
      </p>

      {error || notice ? (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {error ?? notice}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="password">Password</Label>
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              className="text-xs font-medium text-brand transition-colors hover:text-brand/80 focus-visible:outline-none"
              aria-pressed={showPassword}
              aria-controls="password"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            className="h-9"
          />
        </div>

        <Button
          type="submit"
          className="h-10 w-full rounded-lg bg-brand text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
        >
          Sign in
        </Button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        or
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-10 w-full rounded-lg text-sm font-semibold"
        onClick={handleGoogleSignIn}
      >
        <GoogleIcon className="size-4" />
        Continue with Google
      </Button>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        New to Beardoo?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-brand underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </>
  )
}
