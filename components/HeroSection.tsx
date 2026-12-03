"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_CONTACT,
  LOCATION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  PURPOSE_OPTIONS,
  type BrajLocationKey,
  type PropertyCategoryType,
  type SearchCriteria,
  type SearchIntent,
} from "@/data/siteContent";

interface HeroSectionProps {
  onApplySearch: (criteria: SearchCriteria) => void;
}

const INTENT_TABS: SearchIntent[] = ["Buy", "Sell", "Consultation"];

export function HeroSection({ onApplySearch }: HeroSectionProps) {
  const [intent, setIntent] = useState<SearchIntent>("Buy");
  const [location, setLocation] = useState<BrajLocationKey>("vrindavan");
  const [propertyType, setPropertyType] = useState<PropertyCategoryType>("All");
  const [purpose, setPurpose] = useState<string>("flexible");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onApplySearch({
      intent,
      location,
      propertyType,
      purpose,
    });

    const targetId = intent === "Buy" ? "properties" : "contact";
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  const submitLabel =
    intent === "Sell"
      ? "List Your Property"
      : intent === "Consultation"
        ? "Book Consultation"
        : "Find Options";

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden bg-navy-dark py-8 sm:py-10 lg:min-h-[calc(100svh-80px)] lg:py-12"
    >
      <Image
        src="/images/hero-residence.jpg"
        alt="Contemporary luxury residential architecture in Vrindavan at twilight"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/75 to-navy-dark/92"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-dark/88 via-navy/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-white/8 px-4 py-1.5 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-gold"
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium tracking-[0.2em] text-gold-light uppercase sm:text-xs">
              Vrindavan &middot; Mathura &middot; Govardhan &middot; Barsana
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
            Trusted Real Estate Guidance in Vrindavan &amp; the Braj Region.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
            Vrindavan Properties provides personalized, transparent property
            consultation for residential plots, flats, independent homes, and
            buy/sell enquiries across Vrindavan, Mathura, Govardhan, and
            Barsana.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <Link
              href="#properties"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("properties")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-semibold tracking-wide text-navy-dark shadow-md transition-all duration-200 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-7 sm:py-3.5"
            >
              Explore Properties
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            <a
              href={BUSINESS_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 bg-navy-dark/75 px-5 py-3 text-sm font-semibold tracking-wide text-gold-light backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-navy-dark hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-6 sm:py-3.5"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
              </svg>
              WhatsApp Enquiry
            </a>

            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="inline-flex items-center justify-center rounded-sm border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-6 sm:py-3.5"
            >
              Call {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Property Requirement Finder */}
        <div className="mt-7 animate-fade-up-delay-1 sm:mt-8 lg:mt-9">
          <div className="rounded-md border border-white/15 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-3.5">
              <div
                role="tablist"
                aria-label="Property advisory mode"
                className="inline-flex rounded-sm bg-surface p-1"
              >
                {INTENT_TABS.map((tab) => {
                  const active = intent === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setIntent(tab)}
                      className={`rounded-sm px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 sm:px-5 sm:text-sm ${
                        active
                          ? "bg-navy text-white shadow-sm"
                          : "text-foreground/75 hover:text-navy"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-muted">
                {intent === "Sell"
                  ? "Jump directly to the List / Sell Your Property form"
                  : intent === "Consultation"
                    ? "Schedule a personalized consultation with our team"
                    : "Explore property guides or prepare your requirement brief"}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label
                  htmlFor="hero-location"
                  className="block text-xs font-semibold tracking-wider text-navy/80 uppercase"
                >
                  Location
                </label>
                <select
                  id="hero-location"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value as BrajLocationKey)
                  }
                  className="mt-1 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                >
                  {LOCATION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-property-type"
                  className="block text-xs font-semibold tracking-wider text-navy/80 uppercase"
                >
                  Property Type
                </label>
                <select
                  id="hero-property-type"
                  value={propertyType}
                  onChange={(e) =>
                    setPropertyType(e.target.value as PropertyCategoryType)
                  }
                  className="mt-1 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                >
                  {PROPERTY_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-purpose"
                  className="block text-xs font-semibold tracking-wider text-navy/80 uppercase"
                >
                  Purpose
                </label>
                <select
                  id="hero-purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                >
                  {PURPOSE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-navy px-6 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  <svg
                    className="h-4 w-4 text-gold"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                  </svg>
                  {submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
