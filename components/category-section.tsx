import Link from "next/link"
import {
  Brush,
  Droplet,
  Flower,
  Hand,
  Leaf,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type Category = {
  title: string
  services: number
  href: string
  icon: LucideIcon
}

const categories: Category[] = [
  {
    title: "Haircut & Styling",
    services: 2,
    href: "/browse-services?category=Haircut%20%26%20Styling",
    icon: Scissors,
  },
  {
    title: "Hair Coloring",
    services: 1,
    href: "/browse-services?category=Hair%20Coloring",
    icon: Droplet,
  },
  {
    title: "Hair Treatment",
    services: 1,
    href: "/browse-services?category=Hair%20Treatment",
    icon: Sparkles,
  },
  {
    title: "Facial & Skincare",
    services: 1,
    href: "/browse-services?category=Facial%20%26%20Skincare",
    icon: Leaf,
  },
  {
    title: "Makeup",
    services: 1,
    href: "/browse-services?category=Makeup",
    icon: Brush,
  },
  {
    title: "Manicure & Pedicure",
    services: 2,
    href: "/browse-services?category=Manicure%20%26%20Pedicure",
    icon: Hand,
  },
  {
    title: "Spa & Massage",
    services: 1,
    href: "/browse-services?category=Spa%20%26%20Massage",
    icon: Flower,
  },
]

export function CategorySection() {
  return (
    <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              Categories
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-[38px]">
              Explore by category
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
            Know what you want? Jump straight to that part of the menu.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <li key={category.title}>
                <Link
                  href={category.href}
                  className={cn(
                    "group flex h-full flex-col rounded-[10px] border border-border/70 bg-white p-5 transition-colors",
                    "hover:border-brand focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none",
                    "dark:border-white/5 dark:bg-black/20 dark:hover:border-brand/60"
                  )}
                >
                  <Icon
                    className="size-5 text-brand transition-transform group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="mt-7 font-display text-[17px] leading-snug font-semibold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground dark:text-[#b9a08c]">
                    {category.services}{" "}
                    {category.services === 1
                      ? "service available"
                      : "services available"}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
