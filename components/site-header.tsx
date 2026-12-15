"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ArrowRight,
  LayoutGrid,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient, useSession } from "@/lib/auth-client"
import {
  getDashboardPath,
  getProfilePath,
  normalizeRole,
} from "@/lib/roles"
import { cn, getInitials } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/browse-services", label: "Browse Services" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const { data: session, isPending } = useSession()

  const user = session?.user
  const role = normalizeRole(user?.role)
  const dashboardHref = getDashboardPath(role)
  const profileHref = getProfilePath(role)
  const firstName = user?.name?.trim().split(/\s+/)[0] ?? "Account"

  React.useEffect(() => {
    if (!session?.user.isBlocked) return

    void authClient.signOut().then(() => {
      router.replace("/sign-in?blocked=1")
      router.refresh()
    })
  }, [session?.user.isBlocked, router])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  async function handleSignOut() {
    await authClient.signOut()
    setMenuOpen(false)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:h-19">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-full bg-brand font-display text-lg leading-none font-bold text-brand-foreground">
            B
          </span>
          <span className="font-display text-xl leading-none font-semibold tracking-tight sm:text-[22px]">
            Beardoo
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[15px] font-medium transition-colors hover:text-foreground",
                isActive(link.href)
                  ? "text-brand"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <Link
              href={dashboardHref}
              className={cn(
                "text-[15px] font-medium transition-colors hover:text-foreground",
                pathname.startsWith("/dashboard")
                  ? "text-brand"
                  : "text-muted-foreground"
              )}
            >
              Dashboard
            </Link>
          ) : null}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="w-9 justify-center px-0 sm:w-auto sm:px-3.5" />

          {isPending ? (
            <span
              className="h-10 w-10 animate-pulse rounded-full bg-muted sm:w-24"
              aria-hidden="true"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="group flex h-10 items-center gap-2 rounded-full border border-brand/40 bg-background py-1 pr-2.5 pl-1 text-sm font-medium shadow-[0_0_0_3px_var(--brand-soft)] transition-colors hover:bg-brand-soft/50 focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none data-popup-open:bg-brand-soft/60"
                aria-label="Open account menu"
              >
                <span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-soft text-[11px] font-bold tracking-wide text-brand dark:bg-brand/25 dark:text-[#f4b8cb]">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  ) : (
                    getInitials(user.name ?? "")
                  )}
                </span>
                <span className="hidden sm:inline">{firstName}</span>
                <ArrowRight
                  className="hidden size-4 text-foreground/80 sm:block"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="min-w-72 rounded-xl p-2"
              >
                <div className="px-2 pt-1 pb-3">
                  <p className="text-[17px] font-semibold tracking-tight">
                    {user.name}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground capitalize">
                    {user.role ?? "customer"}
                  </p>
                </div>
                <DropdownMenuSeparator className="mx-0" />
                <DropdownMenuItem
                  render={<Link href={dashboardHref} />}
                  className="mt-1 gap-2.5 rounded-lg px-2.5 py-2.5 text-[15px] focus:bg-brand-soft! focus:text-brand! dark:focus:bg-brand/15! dark:focus:text-[#f4b8cb]!"
                >
                  <LayoutGrid
                    className="size-4.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  render={<Link href={profileHref} />}
                  className="gap-2.5 rounded-lg px-2.5 py-2.5 text-[15px] focus:bg-brand-soft! focus:text-brand! dark:focus:bg-brand/15! dark:focus:text-[#f4b8cb]!"
                >
                  <User
                    className="size-4.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="gap-2.5 rounded-lg px-2.5 py-2.5 text-[15px] focus:bg-brand-soft! focus:text-brand! dark:focus:bg-brand/15! dark:focus:text-[#f4b8cb]!"
                >
                  <LogOut
                    className="size-4.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="hidden rounded-md px-2 py-1.5 text-sm font-medium transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:block"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="hidden h-9 items-center justify-center rounded-[10px] bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/30 active:translate-y-px sm:inline-flex"
              >
                Sign Up
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
          >
            {menuOpen ? (
              <X className="size-4.5" aria-hidden="true" />
            ) : (
              <Menu className="size-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-border/70 bg-background md:hidden"
        >
          <nav
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors hover:bg-muted",
                  isActive(link.href)
                    ? "text-brand"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  Dashboard
                </Link>
                <Link
                  href={profileHref}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  My Profile
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:hidden"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex h-10 items-center justify-center rounded-[10px] bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 active:translate-y-px sm:hidden"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
