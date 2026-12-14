"use client"

import * as React from "react"
import { Ban, CircleCheck, Search } from "lucide-react"

import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { updateUserBlockStatus } from "@/lib/action/users"
import { cn, getInitials } from "@/lib/utils"
import type { User } from "@/types/user"

const TABLE_HEAD_CLASS =
  "h-11 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"

const ACTION_BUTTON =
  "inline-flex h-7 items-center gap-1.5 rounded-md border bg-background px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function AccountBadge({ isBlocked }: { isBlocked: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium",
        isBlocked
          ? "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300"
          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300"
      )}
    >
      <span
        className="size-1.5 shrink-0 rounded-full bg-current"
        aria-hidden="true"
      />
      {isBlocked ? "Blocked" : "Active"}
    </span>
  )
}

function CustomerCell({ user }: { user: User }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-[11px] font-bold tracking-wide text-brand dark:bg-brand/20 dark:text-[#f0b7ca]">
        {getInitials(user.name)}
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-foreground">{user.name}</p>
        <p className="mt-0.5 max-w-52 truncate text-[11px] text-muted-foreground">
          {user.email}
        </p>
      </div>
    </div>
  )
}

function AccountAction({
  user,
  isUpdating,
  onToggle,
}: {
  user: User
  isUpdating: boolean
  onToggle: (user: User) => void
}) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={() => onToggle(user)}
        disabled={isUpdating}
        className={cn(
          ACTION_BUTTON,
          "disabled:cursor-not-allowed disabled:opacity-60",
          user.isBlocked
            ? "border-border hover:bg-muted"
            : "border-destructive/30 text-destructive hover:bg-destructive/10"
        )}
      >
        {user.isBlocked ? (
          <CircleCheck className="size-3.5" aria-hidden="true" />
        ) : (
          <Ban className="size-3.5" aria-hidden="true" />
        )}
        {isUpdating
          ? "Saving..."
          : user.isBlocked
            ? "Unblock"
            : "Block"}
      </button>
    </div>
  )
}

function UserTable({
  users,
  updatingId,
  onToggle,
}: {
  users: User[]
  updatingId: string | null
  onToggle: (user: User) => void
}) {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-background">
      <Table className="min-w-175">
        <TableHeader>
          <TableRow className="border-border/70 bg-muted/40 hover:bg-muted/40">
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[34%] pl-4")}>
              Customer
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[18%]")}>
              Phone
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[16%]")}>
              Joined
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[14%]")}>
              Account
            </TableHead>
            <TableHead className={cn(TABLE_HEAD_CLASS, "w-[18%] pr-4")}>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-12 text-center text-sm text-muted-foreground"
              >
                No customers found.
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <TableRow key={user.id} className="border-border/70">
                <TableCell className="py-3.5 pl-4">
                  <CustomerCell user={user} />
                </TableCell>
                <TableCell className="py-3.5 text-xs text-foreground">
                  {user.phone || "—"}
                </TableCell>
                <TableCell className="py-3.5 text-xs text-foreground">
                  {formatDate(user.joinedAt)}
                </TableCell>
                <TableCell className="py-3.5">
                  <AccountBadge isBlocked={user.isBlocked} />
                </TableCell>
                <TableCell className="py-3.5 pr-4">
                  <AccountAction
                    user={user}
                    isUpdating={updatingId === user.id}
                    onToggle={onToggle}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

type ManageUsersViewProps = {
  initialUsers: User[]
  error: string | null
}

export function ManageUsersView({
  initialUsers,
  error,
}: ManageUsersViewProps) {
  const [users, setUsers] = React.useState<User[]>(initialUsers)
  const [updatingId, setUpdatingId] = React.useState<string | null>(null)
  const [query, setQuery] = React.useState("")
  const search = query.trim().toLowerCase()

  const filteredUsers = search
    ? users.filter(
        (user) =>
          user.name.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search)
      )
    : users

  async function handleToggleBlock(user: User) {
    const isBlocked = !user.isBlocked
    setUpdatingId(user.id)

    try {
      await updateUserBlockStatus(user.id, isBlocked)
      setUsers((current) =>
        current.map((item) =>
          item.id === user.id ? { ...item, isBlocked } : item
        )
      )
      toast.add({
        type: "success",
        title: isBlocked ? "Customer blocked" : "Customer unblocked",
        description: isBlocked
          ? `${user.name} can no longer sign in.`
          : `${user.name} can sign in again.`,
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not update customer",
        description: "Something went wrong. Please try again.",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <>
      <DashboardPageHeader
        eyebrow="Admin dashboard"
        title="Manage users"
        description="See registered customers and block accounts that should not book."
      />

      {error ? (
        <div
          role="alert"
          className="mt-7 rounded-xl border border-destructive/20 bg-destructive/5 p-6"
        >
          <p className="text-sm font-semibold text-destructive">
            Could not load users.
          </p>
          <p className="mt-1 text-sm text-destructive/80">{error}</p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name or email"
                aria-label="Search by name or email"
                className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </div>
            <p className="shrink-0 text-xs text-muted-foreground">
              {filteredUsers.length} of {users.length} customers
            </p>
          </div>

          <UserTable
            users={filteredUsers}
            updatingId={updatingId}
            onToggle={handleToggleBlock}
          />
        </>
      )}
    </>
  )
}
