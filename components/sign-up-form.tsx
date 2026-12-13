"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GoogleIcon } from "@/components/google-icon"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

export function SignUpForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = React.useState(false)
  const [password, setPassword] = React.useState("")
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const requirements = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "One uppercase letter", met: /[A-Z]/.test(password) },
    { label: "One lowercase letter", met: /[a-z]/.test(password) },
  ]

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const formData = new FormData(event.currentTarget)
      const data = Object.fromEntries(formData.entries())
      const phone = String(data.phone ?? "").trim()

      let imageUrl: string | undefined
      const file = formData.get("profileImage")

      if (file instanceof File && file.size > 0) {
        const uploadBody = new FormData()
        uploadBody.append("file", file)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: uploadBody,
        })
        const result = await response.json().catch(() => null)

        if (!response.ok || !result?.url) {
          throw new Error(
            result?.error ?? "Image upload failed. Please try again."
          )
        }

        imageUrl = result.url as string
      }

      const payload = {
        name: String(data.fullName),
        email: String(data.email),
        password: String(data.password),
        ...(phone ? { phone } : {}),
        ...(imageUrl ? { image: imageUrl } : {}),
        isBlocked: false,
        callbackURL: "/",
      }

      const { data: signUpData, error: signUpError } =
        await authClient.signUp.email(payload)

      if (signUpError) {
        throw new Error(signUpError.message ?? "Could not create your account.")
      }

      if (signUpData) {
        router.push("/")
      }
    } catch (submitError) {
      console.error(submitError)
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again."
      )
      setIsSubmitting(false)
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
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Takes less than a minute. You&apos;ll land on your customer dashboard.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            placeholder="Ayesha Rahman"
            className="h-9"
          />
        </div>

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
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+880 1712 345678"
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
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-9"
          />
          <ul className="space-y-1 pt-1.5">
            {requirements.map((requirement) => (
              <li
                key={requirement.label}
                className={cn(
                  "flex items-center gap-1.5 text-xs transition-colors",
                  requirement.met
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground"
                )}
              >
                <Check className="size-3.5" aria-hidden="true" />
                {requirement.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profileImage">Profile Image (Optional)</Label>
          <Input
            id="profileImage"
            name="profileImage"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            onChange={handleFileChange}
            className="h-9 cursor-pointer py-1 file:mr-2 file:rounded-sm file:bg-white file:px-2 file:text-neutral-900 file:ring-1 file:ring-black/15"
          />

          <div className="flex items-center gap-4 pt-0.5">
            <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-soft text-brand dark:bg-brand/20">
              {previewUrl ? (
                <Image
                  src={previewUrl}
                  alt="Profile image preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <span className="font-display text-xl font-semibold">?</span>
              )}
            </span>
            <p className="text-xs leading-relaxed text-muted-foreground">
              PNG, JPG, WebP or AVIF.
            </p>
          </div>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 max-lg:text-red-300"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full rounded-lg bg-brand text-sm font-semibold text-brand-foreground shadow-sm hover:bg-brand/90 focus-visible:ring-brand/40"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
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
        Sign up with Google
      </Button>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-brand underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  )
}
