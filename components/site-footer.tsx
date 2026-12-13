import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/browse-services", label: "Browse Services" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Sign Up" },
]

const accountLinks = [
  { href: "/dashboard", label: "Customer Dashboard" },
  { href: "/appointments", label: "My Appointments" },
  { href: "/profile", label: "My Profile" },
]

const socialLinks = [
  {
    href: "https://www.instagram.com",
    label: "Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    href: "https://www.facebook.com",
    label: "Facebook",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    href: "https://www.tiktok.com",
    label: "TikTok",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
      </svg>
    ),
  },
]

const openingHours = [
  { days: "Saturday – Thursday", hours: "10:00 – 21:00" },
  { days: "Friday", hours: "14:00 – 21:00" },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#1b1b1d] text-white">
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.5fr_1.4fr] lg:gap-8">
          <div className="max-w-xs">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-md focus-visible:ring-3 focus-visible:ring-white/30 focus-visible:outline-none"
            >
              <span className="grid size-9 place-items-center rounded-full bg-white font-display text-lg leading-none font-bold text-brand">
                B
              </span>
              <span className="font-display text-[22px] leading-none font-semibold tracking-tight">
                Beardoo
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Browse salon services, request your visit and pay online once the
              salon confirms your time.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-white/30 focus-visible:outline-none"
                >
                  <span className="size-4.5 [&>svg]:size-full">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2
              id="footer-explore"
              className="text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase"
            >
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-account">
            <h2
              id="footer-account"
              className="text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase"
            >
              Account
            </h2>
            <ul className="mt-4 space-y-2.5">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href="tel:+8801700000000"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-white/60"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  +880 1700-000000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@beardoo.example"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-white/60"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  hello@beardoo.example
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-white/60"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>
                  House 12, Road 5, Gulshan 1,
                  <br />
                  Dhaka 1212
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase">
              Opening Hours
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              {openingHours.map((slot) => (
                <div
                  key={slot.days}
                  className="flex items-baseline justify-between gap-3 text-white/75"
                >
                  <dt>{slot.days}</dt>
                  <dd className="text-right whitespace-nowrap">
                    {slot.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Beardoo. All rights reserved.</p>
          <p>Prices in BDT (৳). Times shown in Dhaka time.</p>
        </div>
      </div>
    </footer>
  )
}
