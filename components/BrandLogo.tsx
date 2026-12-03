import Image from "next/image";
import Link from "next/link";
import { BUSINESS_CONTACT } from "@/data/siteContent";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  href?: string;
}

/**
 * Renders the official Vrindavan Properties logo (/logo.jpeg)
 * preserving its original proportions and brand wordmark.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = true,
  href = "/",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      aria-label="Vrindavan Properties — Home"
    >
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sm transition-shadow duration-200 ${
          isLight
            ? "bg-white p-1.5 shadow-sm ring-1 ring-gold/35"
            : "bg-white ring-1 ring-navy/10"
        }`}
      >
        <Image
          src={BUSINESS_CONTACT.logo}
          alt={BUSINESS_CONTACT.logoAlt}
          width={1280}
          height={1280}
          priority={!isLight}
          className={
            isLight
              ? "h-16 w-16 object-contain sm:h-20 sm:w-20"
              : "h-12 w-12 object-contain sm:h-14 sm:w-14"
          }
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-sm font-semibold tracking-[0.06em] uppercase transition-colors duration-200 sm:text-base ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          {BUSINESS_CONTACT.brandName}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.2em] uppercase sm:text-[10px] sm:tracking-[0.22em] ${
              isLight ? "text-gold-light" : "text-gold"
            }`}
          >
            {BUSINESS_CONTACT.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
