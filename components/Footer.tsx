import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  BUSINESS_CONTACT,
  NAV_LINKS,
  SEO_GUIDE_LINKS,
} from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-dark pb-16 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="light" showTagline href="/" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              A dedicated real estate consultancy serving buyers and property
              owners across Vrindavan, Mathura, Govardhan, and Barsana with
              transparent communication and personalized guidance.
            </p>
            <p className="mt-4 text-xs tracking-[0.18em] text-gold-light uppercase">
              {BUSINESS_CONTACT.tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Quick Links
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
              <li>
                <Link
                  href="/buy-property-in-vrindavan"
                  className="text-white/75 transition-colors hover:text-gold-light"
                >
                  Buy Property
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-property-in-vrindavan"
                  className="text-white/75 transition-colors hover:text-gold-light"
                >
                  Sell Property
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Braj Property Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SEO_GUIDE_LINKS.slice(0, 8).map((link) => (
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

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              Official Contact
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-white/80">
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Office Address
                </span>
                <address className="mt-1 not-italic leading-relaxed">
                  {BUSINESS_CONTACT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Phone
                </span>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="mt-1 inline-block font-medium text-white transition-colors hover:text-gold-light"
                >
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  Email
                </span>
                <a
                  href={`mailto:${BUSINESS_CONTACT.adminEmail}`}
                  className="mt-1 inline-block break-all font-medium text-white transition-colors hover:text-gold-light"
                >
                  {BUSINESS_CONTACT.adminEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium text-white/50 uppercase">
                  WhatsApp
                </span>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-gold-light transition-colors hover:border-gold hover:bg-white/10 hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 Vrindavan Properties. All rights reserved. &middot;
            Owner: {BUSINESS_CONTACT.founder.name}
          </p>
          <p>
            <a
              href="https://www.appnix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold-light hover:decoration-gold-light"
            >
              Designed &amp; Developed by Appnix Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
