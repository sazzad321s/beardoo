"use client"

import * as React from "react"
import { Menu } from "lucide-react"

import { DashboardSidebar, type DashboardUser } from "@/components/dashboard/dashboard-sidebar"
import { dashboardNav } from "@/components/dashboard/dashboard-nav-links"
import type { UserRole } from "@/lib/roles"

type DashboardShellProps = {
  role: UserRole
  user: DashboardUser
  children: React.ReactNode
}

export function DashboardShell({ role, user, children }: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const nav = dashboardNav[role]
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="flex min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-4.75rem)]">
      <aside className="hidden w-[264px] shrink-0 border-r border-border/70 lg:block">
        <div className="sticky top-19 h-[calc(100svh-4.75rem)]">
          <DashboardSidebar role={role} user={user} />
        </div>
      </aside>

      <div className="min-w-0 flex-1 bg-muted/20">
        <div className="flex items-center justify-between gap-4 border-b border-border/70 px-4 py-3 lg:hidden">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-brand uppercase dark:text-gold">
            {nav.title}
          </p>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="dashboard-mobile-menu"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Menu className="size-4" aria-hidden="true" />
            Menu
          </button>
        </div>

        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </div>
      </div>

      {menuOpen ? (
        <div
          id="dashboard-mobile-menu"
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`${nav.title} menu`}
        >
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close dashboard menu"
            className="absolute inset-0 bg-black/50"
          />
          <div className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-border/70 shadow-xl">
            <DashboardSidebar
              role={role}
              user={user}
              onClose={closeMenu}
              onNavigate={closeMenu}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
