import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { CONTACT_PLACEHOLDERS, NAV_LINKS } from "@/data/siteContent";

const SECONDARY_LINKS = [
  { label: "Property Categories", href: "#categories" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="light" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Dedicated to helping individuals, families, and businesses
              navigate residential, commercial, plot, and investment properties
              with transparency and care.
            </p>
            <p className="mt-4 text-xs tracking-[0.18em] text-gold-light uppercase">
              Your Goal, Our Expertise
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {SECONDARY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Contact Information (Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Address
                </span>
                <span>{CONTACT_PLACEHOLDERS.address}</span>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Phone
                </span>
                <span>{CONTACT_PLACEHOLDERS.phone}</span>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Email
                </span>
                <span>{CONTACT_PLACEHOLDERS.email}</span>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Social Channels
                </span>
                <span className="text-xs text-white/60">
                  Official social links will appear here once verified URLs are
                  available.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 Vrindavan Properties. All rights reserved.</p>
          <p>
            Sample showcase cards and placeholder contact details are shown
            until verified business data is supplied.
          </p>
        </div>
      </div>
    </footer>
  );
}
