"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { AccountBadge } from "@/components/dashboard/account-badge"
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { updateUser } from "@/lib/action/users"
import { authClient } from "@/lib/auth-client"
import { ROLE_LABELS, type UserRole } from "@/lib/roles"
import { uploadImage } from "@/lib/upload-image"
import { cn, getInitials } from "@/lib/utils"

type ProfileUser = {
  id: string
  name: string
  email: string
  image?: string | null
  phone?: string | null
  isBlocked?: boolean | null
  createdAt: Date | string
}

type ProfileViewProps = {
  role: UserRole
  user: ProfileUser
}

type ImageMode = "upload" | "url"

const IMAGE_TABS: { value: ImageMode; label: string }[] = [
  { value: "upload", label: "Upload image" },
  { value: "url", label: "Image URL" },
]

function formatDate(value: Date | string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function ProfileView({ role, user }: ProfileViewProps) {
  const router = useRouter()
  const [name, setName] = React.useState(user.name)
  const [phone, setPhone] = React.useState(user.phone ?? "")
  const [imageUrl, setImageUrl] = React.useState(user.image ?? "")
  const [imageMode, setImageMode] = React.useState<ImageMode>("upload")
  const [file, setFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [isSaving, setIsSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const previewUrlRef = React.useRef<string | null>(null)

  // Release the last local preview when the page unmounts.
  React.useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    }
  }, [])

  const avatarSrc =
    imageMode === "upload" && previewUrl ? previewUrl : imageUrl
  const isAdmin = role === "admin"

  function clearPreview() {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = null
    setPreviewUrl(null)
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null

    clearPreview()
    setFile(selectedFile)

    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile)
      previewUrlRef.current = url
      setPreviewUrl(url)
    }
  }

  function handleDiscard() {
    setName(user.name)
    setPhone(user.phone ?? "")
    setImageUrl(user.image ?? "")
    setImageMode("upload")
    setFile(null)
    setError(null)
    clearPreview()

    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSaving(true)

    try {
      const image = file ? await uploadImage(file) : imageUrl.trim()

      await updateUser(user.id, {
        name: name.trim(),
        phone: phone.trim(),
        image,
      })

      setImageUrl(image)
      setFile(null)
      clearPreview()

      if (fileInputRef.current) fileInputRef.current.value = ""

      toast.add({
        type: "success",
        title: "Profile updated",
        description: "Your changes have been saved.",
      })

      router.refresh()
      authClient.$store.notify("$sessionSignal")
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not update your profile. Please try again."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow={isAdmin ? "Admin dashboard" : "Customer dashboard"}
        title="My profile"
        description={
          isAdmin
            ? "Keep your admin details up to date."
            : "Keep your contact details and photo up to date."
        }
      />

      <div className="mt-7 grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-border/70 bg-card p-6 text-center shadow-sm">
          <span className="mx-auto grid size-24 place-items-center overflow-hidden rounded-full bg-brand-soft text-3xl font-semibold tracking-wide text-brand dark:bg-brand/25 dark:text-[#f4b8cb]">
            {avatarSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarSrc}
                alt={`${name.trim() || user.name}'s profile photo`}
                className="size-full object-cover"
              />
            ) : (
              getInitials(name || user.name)
            )}
          </span>

          <p className="mt-4 font-display text-xl leading-tight font-semibold tracking-tight">
            {name.trim() || user.name}
          </p>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {user.email}
          </p>

          <div className="mt-5 space-y-3 border-t border-border/70 pt-4 text-xs">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Role</span>
              <span className="font-medium text-foreground">
                {ROLE_LABELS[role]}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Member since</span>
              <span className="font-medium text-foreground">
                {formatDate(user.createdAt)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Account</span>
              <AccountBadge isBlocked={user.isBlocked ?? false} />
            </div>
          </div>
        </aside>

        <section className="rounded-xl border border-border/70 bg-card p-6 shadow-sm">
          <h2 className="font-display text-xl font-semibold tracking-tight">
            Profile information
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Full name</Label>
              <Input
                id="profile-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                required
                className="h-9"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="profile-phone">Phone number</Label>
                <Input
                  id="profile-phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  autoComplete="tel"
                  placeholder="+880 1XXX-XXXXXX"
                  className="h-9"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="profile-email">Email</Label>
                <Input
                  id="profile-email"
                  value={user.email}
                  readOnly
                  disabled
                  className="h-9 disabled:opacity-100"
                />
                <p className="text-[11px] text-muted-foreground">
                  Email can&apos;t be changed here.
                </p>
              </div>
            </div>

            <div>
              <Label>Profile image</Label>

              <div className="mt-2 inline-flex gap-1 rounded-lg border border-border/70 bg-muted/40 p-1">
                {IMAGE_TABS.map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setImageMode(tab.value)}
                    aria-pressed={imageMode === tab.value}
                    className={cn(
                      "h-7 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      imageMode === tab.value
                        ? "bg-brand-soft text-brand shadow-sm dark:bg-brand/25 dark:text-[#f4b8cb]"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {imageMode === "upload" ? (
                <Input
                  key="upload"
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={handleFileChange}
                  className="mt-3 h-9 cursor-pointer file:mr-2"
                />
              ) : (
                <Input
                  key="url"
                  type="url"
                  value={imageUrl}
                  onChange={(event) => setImageUrl(event.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="mt-3 h-9"
                />
              )}
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
              >
                {error}
              </p>
            ) : null}

            <div
              className={cn(
                "mt-6 h-3.5 rounded-full bg-brand-soft",
                isSaving && "animate-pulse"
              )}
              aria-hidden="true"
            />

            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={handleDiscard}
                disabled={isSaving}
                className="h-9 rounded-lg px-4"
              >
                Discard changes
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="h-9 rounded-lg bg-brand px-4 font-semibold text-brand-foreground hover:bg-brand/90"
              >
                {isSaving ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
