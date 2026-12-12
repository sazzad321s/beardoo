"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GoogleIcon } from "@/components/google-icon"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"



export function SignInForm() {
  const [showPassword, setShowPassword] = React.useState(false)
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())
    console.log("sign-in", data)

    const {data: signInData, error} = await authClient.signIn.email({
      email: data.email as string,
      password: data.password as string,
      rememberMe: true,
      callbackURL: "/",
    })
    if (error) {
      console.error("Sign-in error:", error)
    }
    if (signInData) {
      console.log("Sign-in successful:", signInData)
      router.push("/")
    }
  }

  const handleGoogleSignIn = async () => {
      const {error} = await authClient.signIn.social({
            provider: "google",
            callbackURL: "/"
        })
       if (error) {
        console.log("Google sign-in error:", error)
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
