"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LogOut, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { ROLE_LABELS, type UserRole } from "@/lib/roles"
import { cn, getInitials } from "@/lib/utils"
import { dashboardNav } from "@/components/dashboard/dashboard-nav-links"

export type DashboardUser = {
  name: string
  email: string
  image?: string | null
}

type DashboardSidebarProps = {
  role: UserRole
  user: DashboardUser
  onNavigate?: () => void
  onClose?: () => void
}

export function DashboardSidebar({
  role,
  user,
  onNavigate,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const nav = dashboardNav[role]

  async function handleSignOut() {
    onNavigate?.()
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      {onClose ? (
        <div className="flex justify-end px-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dashboard menu"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <X className="size-4.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        <p className="px-3 text-[10px] font-semibold tracking-[0.18em] text-brand uppercase dark:text-gold">
          {nav.title}
        </p>

        <nav aria-label={nav.title} className="mt-4 flex flex-col gap-1">
          {nav.items.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`)
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors focus-visible:ring-3 focus-visible:ring-brand/25 focus-visible:outline-none",
                  active
                    ? "bg-brand-soft text-brand dark:bg-brand/15 dark:text-[#f0b7ca]"
                    : "text-foreground/75 hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon
                  className="size-[18px] shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-border/70 px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-soft text-[11px] font-bold tracking-wide text-brand dark:bg-brand/20 dark:text-[#f0b7ca]">
            {user.image ? (
              <Image
                src={user.image}
                alt=""
                fill
                sizes="36px"
                className="object-cover"
              />
            ) : (
              getInitials(user.name)
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] leading-tight font-semibold">
              {user.name}
            </p>
            <p className="mt-0.5 text-xs text-gold">{ROLE_LABELS[role]}</p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleSignOut}
          className="mt-4 h-9 w-full justify-center gap-2 rounded-lg text-[13px] font-semibold"
        >
          <LogOut className="size-4" strokeWidth={1.8} aria-hidden="true" />
          Logout
        </Button>
      </div>
    </div>
  )
}
