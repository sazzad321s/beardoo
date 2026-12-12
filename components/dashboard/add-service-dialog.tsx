"use client"

import * as React from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  SERVICE_CATEGORIES,
  SERVICE_STATUSES,
  type NewServiceInput,
  type ServiceCategory,
  type ServiceStatus,
} from "@/types/service"

type AddServiceDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (service: NewServiceInput) => Promise<void>
}

type FormState = {
  name: string
  category: ServiceCategory
  status: ServiceStatus
  description: string
  price: string
  duration: string
  image: File | null
}

const emptyForm: FormState = {
  name: "",
  category: SERVICE_CATEGORIES[0],
  status: "active",
  description: "",
  price: "",
  duration: "",
  image: null,
}

export function AddServiceDialog({
  open,
  onOpenChange,
  onSubmit,
}: AddServiceDialogProps) {
  const [form, setForm] = React.useState<FormState>(emptyForm)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function updateField<Key extends keyof FormState>(
    key: Key,
    value: FormState[Key]
  ) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function resetForm() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    if (fileInputRef.current) fileInputRef.current.value = ""
    setPreviewUrl(null)
    setError(null)
    setForm(emptyForm)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) resetForm()
    onOpenChange(nextOpen)
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null

    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
    updateField("image", file)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category,
        status: form.status,
        description: form.description.trim(),
        price: Number(form.price),
        durationMinutes: Number(form.duration),
        image: form.image,
      })

      resetForm()
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-[520px]">
        <div className="px-5 pt-5">
          <DialogTitle className="font-display text-xl font-semibold tracking-tight">
            Add new service
          </DialogTitle>
          <div
            className="relative mt-3 h-3.5 w-full overflow-hidden rounded-full bg-brand-soft"
            aria-hidden="true"
          >
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt=""
                fill
                unoptimized
                sizes="480px"
                className="object-cover"
              />
            ) : null}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="service-name">Service name</Label>
              <Input
                id="service-name"
                required
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="e.g. Signature Haircut & Blow-dry"
                className="h-10 focus-visible:border-brand focus-visible:ring-brand/25"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="service-category">Service category</Label>
                <Select
                  value={form.category}
                  onValueChange={(value) =>
                    updateField("category", value as ServiceCategory)
                  }
                >
                  <SelectTrigger
                    id="service-category"
                    className="h-10 w-full bg-background px-3 focus-visible:border-brand focus-visible:ring-brand/25"
                  >
                    <SelectValue>{form.category}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="service-status">Service status</Label>
                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    updateField("status", value as ServiceStatus)
                  }
                >
                  <SelectTrigger
                    id="service-status"
                    className="h-10 w-full bg-background px-3 focus-visible:border-brand focus-visible:ring-brand/25"
                  >
                    <SelectValue>
                      {SERVICE_STATUSES.find(
                        (status) => status.value === form.status
                      )?.label ?? form.status}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_STATUSES.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="service-description">Description</Label>
              <Textarea
                id="service-description"
                required
                rows={3}
                value={form.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                placeholder="What is included in this service?"
                className="min-h-24 resize-none focus-visible:border-brand focus-visible:ring-brand/25"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="service-price">Price (BDT)</Label>
                <Input
                  id="service-price"
                  type="number"
                  min={0}
                  step={1}
                  inputMode="numeric"
                  required
                  value={form.price}
                  onChange={(event) => updateField("price", event.target.value)}
                  placeholder="1200"
                  className="h-10 focus-visible:border-brand focus-visible:ring-brand/25"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service-duration">
                  Estimated duration (minutes)
                </Label>
                <Input
                  id="service-duration"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  required
                  value={form.duration}
                  onChange={(event) =>
                    updateField("duration", event.target.value)
                  }
                  placeholder="60"
                  className="h-10 focus-visible:border-brand focus-visible:ring-brand/25"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="service-image">Service image</Label>
              <Input
                id="service-image"
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif"
                required
                onChange={handleImageChange}
                className="h-10 cursor-pointer py-1 file:mr-2 file:rounded-md file:border-0 file:bg-muted file:px-2.5 file:text-sm file:font-medium file:text-foreground focus-visible:border-brand focus-visible:ring-brand/25"
              />
              <p className="text-xs text-muted-foreground">
                Required. PNG, JPG, WebP or AVIF up to 2 MB.
              </p>
            </div>
          </div>

          {error ? (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <div className="mt-5 flex items-center justify-end gap-2 border-t border-border/70 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isSubmitting}
              className="h-9 rounded-lg px-4"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-9 rounded-lg bg-brand px-4 font-semibold text-brand-foreground hover:bg-brand/90"
            >
              {isSubmitting ? "Adding…" : "Add service"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
