"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BUDGET_OPTIONS,
  LOCATION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  type PropertyCategoryType,
  type SearchCriteria,
  type SearchIntent,
} from "@/data/siteContent";

interface HeroSectionProps {
  onApplySearch: (criteria: SearchCriteria) => void;
}

const INTENT_TABS: SearchIntent[] = ["Buy", "Rent", "Commercial"];

export function HeroSection({ onApplySearch }: HeroSectionProps) {
  const [intent, setIntent] = useState<SearchIntent>("Buy");
  const [location, setLocation] = useState<string>("all");
  const [propertyType, setPropertyType] = useState<PropertyCategoryType>("All");
  const [budget, setBudget] = useState<string>("all");

  function handleIntentSelect(nextIntent: SearchIntent) {
    setIntent(nextIntent);
    if (nextIntent === "Commercial") {
      setPropertyType("Commercial Properties");
    } else if (propertyType === "Commercial Properties") {
      setPropertyType("All");
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onApplySearch({
      intent,
      location,
      propertyType,
      budget,
    });
    const el = document.getElementById("properties");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate flex min-h-[640px] flex-col justify-center overflow-hidden bg-navy-dark py-16 sm:py-20 lg:min-h-[720px] lg:py-24"
    >
      <Image
        src="/images/hero-residence.jpg"
        alt="Modern luxury architectural villa residence at twilight"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy-dark/88 via-navy/75 to-navy-dark/92"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 via-navy/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-white/8 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.2em] text-gold-light uppercase">
              Vrindavan Properties &middot; Your Goal, Our Expertise
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Find a Place Where Your Future Begins.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Discover thoughtful residential homes, strategic commercial spaces,
            and long-term property investments with personalized consultation and
            transparent guidance tailored to your goals.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#properties"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-navy-dark shadow-md transition-all duration-200 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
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
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-sm border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Property Search Panel */}
        <div className="mt-10 animate-fade-up-delay-1 sm:mt-12">
          <div className="rounded-md border border-white/15 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
              <div
                role="tablist"
                aria-label="Property search mode"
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
                      onClick={() => handleIntentSelect(tab)}
                      className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 sm:px-5 sm:text-sm ${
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
                Filter demonstration showcase or start a custom consultation
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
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
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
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
                  className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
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
                  htmlFor="hero-budget"
                  className="block text-xs font-semibold tracking-wider text-navy/80 uppercase"
                >
                  Budget Preference
                </label>
                <select
                  id="hero-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((opt) => (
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
                  Search Properties
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
