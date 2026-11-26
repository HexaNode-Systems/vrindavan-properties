import Image from "next/image";
import Link from "next/link";
import { BUSINESS_CONTACT } from "@/data/siteContent";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  href?: string;
}

/**
 * Brand logo component rendering the official Vrindavan Properties asset
 * at /public/logo.jpeg without altering its original aspect ratio or colors.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = true,
  href = "#home",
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
            ? "bg-white p-1.5 shadow-sm ring-1 ring-gold/30"
            : "bg-white"
        }`}
      >
        <Image
          src="/logo.jpeg"
          alt="Vrindavan Properties — Your Goal, Our Expertise"
          width={1280}
          height={1280}
          priority={!isLight}
          className={
            isLight
              ? "h-20 w-20 object-contain sm:h-24 sm:w-24"
              : "h-14 w-14 object-contain sm:h-16 sm:w-16"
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
