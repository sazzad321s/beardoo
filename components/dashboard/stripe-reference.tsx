"use client"

import { Copy } from "lucide-react"

import { toast } from "@/components/ui/toast"

function shortenSessionId(sessionId: string) {
  return sessionId.length > 16 ? `${sessionId.slice(0, 15)}…` : sessionId
}

/** Shortened Stripe session ID with a copy button for the full reference. */
export function StripeReference({ value }: { value: string }) {
  if (!value) {
    return <span className="text-[11px] text-muted-foreground">—</span>
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      toast.add({
        type: "success",
        title: "Copied",
        description: "Stripe reference copied to clipboard.",
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not copy",
        description: "Please copy the Stripe reference manually.",
      })
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <code
        title={value}
        className="inline-block max-w-40 truncate rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] leading-relaxed text-foreground/75"
      >
        {shortenSessionId(value)}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy Stripe reference"
        title="Copy Stripe reference"
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Copy className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
