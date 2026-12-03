"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_CONTACT,
  LOCATION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  VERIFIED_PROPERTIES,
  buildWhatsAppUrl,
  type BrajLocationKey,
  type PropertyCategoryType,
  type SearchCriteria,
  type VerifiedProperty,
} from "@/data/siteContent";

interface FeaturedPropertiesProps {
  activeCriteria: SearchCriteria | null;
  selectedCategory: PropertyCategoryType;
  onSelectCategory: (category: PropertyCategoryType) => void;
  onResetFilters: () => void;
  onRequestConsultation: (prefill: {
    location: string;
    interest: string;
    message: string;
  }) => void;
}

function resolveMatchingGuideHref(
  category: PropertyCategoryType,
  location?: BrajLocationKey
): { label: string; href: string } {
  if (category === "Residential Plots") {
    return {
      label: "View Residential Plots Guide",
      href: "/residential-plots-in-vrindavan",
    };
  }
  if (category === "Flats & Apartments") {
    return {
      label: "View Flats in Vrindavan Guide",
      href: "/flats-in-vrindavan",
    };
  }
  if (category === "Independent Houses & Villas") {
    return {
      label: "View Houses for Sale Guide",
      href: "/houses-for-sale-in-vrindavan",
    };
  }
  if (category === "Investment Properties") {
    return {
      label: "View Property Investment Guide",
      href: "/property-investment-in-vrindavan",
    };
  }
  if (location === "mathura") {
    return {
      label: "Explore Properties in Mathura",
      href: "/properties-in-mathura",
    };
  }
  if (location === "govardhan") {
    return {
      label: "Explore Properties in Govardhan",
      href: "/properties-in-govardhan",
    };
  }
  if (location === "barsana") {
    return {
      label: "Explore Properties in Barsana",
      href: "/properties-in-barsana",
    };
  }
  return {
    label: "Explore Properties in Vrindavan",
    href: "/properties-in-vrindavan",
  };
}

export function FeaturedProperties({
  activeCriteria,
  selectedCategory,
  onSelectCategory,
  onResetFilters,
  onRequestConsultation,
}: FeaturedPropertiesProps) {
  const filteredListings: VerifiedProperty[] = VERIFIED_PROPERTIES.filter(
    (item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (activeCriteria) {
        if (
          activeCriteria.location !== "all" &&
          item.location !== activeCriteria.location
        ) {
          return false;
        }
      }
      return true;
    }
  );

  const hasActiveFilters =
    selectedCategory !== "All" || activeCriteria !== null;

  const selectedLocationLabel =
    LOCATION_OPTIONS.find((l) => l.value === activeCriteria?.location)?.label ??
    "Vrindavan";

  const effectiveInterest =
    selectedCategory !== "All"
      ? selectedCategory
      : activeCriteria?.propertyType && activeCriteria.propertyType !== "All"
        ? activeCriteria.propertyType
        : "Residential Plots";

  const matchingGuide = resolveMatchingGuideHref(
    selectedCategory,
    activeCriteria?.location
  );

  const prefillMessage = [
    `Hello Vrindavan Properties, I am looking for ${effectiveInterest} in ${selectedLocationLabel}`,
    activeCriteria ? `(Mode: ${activeCriteria.intent}).` : ".",
    "Please share verified options and schedule a consultation.",
  ].join(" ");

  return (
    <section
      id="properties"
      aria-labelledby="verified-inventory-heading"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Verified Portfolio &amp; Advisory
            </p>
            <h2
              id="verified-inventory-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Verified Property Availability
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              We do not publish fabricated sample listings or unverified online
              rates. Filter your preferences below to request verified live
              options directly from our office.
            </p>
          </div>

          <div className="rounded-sm border border-navy/12 bg-surface px-4 py-3 text-xs leading-relaxed text-navy">
            <span className="font-semibold uppercase tracking-wider text-gold">
              Zero Fake Listings:
            </span>{" "}
            Only verified owner-confirmed properties are shared during direct
            consultation.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 pb-5">
          <div
            role="group"
            aria-label="Filter property category"
            className="flex flex-wrap gap-2"
          >
            {PROPERTY_TYPE_OPTIONS.map((opt) => {
              const active = selectedCategory === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSelectCategory(opt.value)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-navy text-white shadow-xs"
                      : "border border-navy/15 bg-surface text-foreground/80 hover:border-gold hover:text-navy"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
            >
              Reset Selection
            </button>
          )}
        </div>

        {activeCriteria && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-sm bg-surface px-4 py-2.5 text-xs text-foreground/85">
            <span className="font-semibold text-navy">Selected Brief:</span>
            <span className="rounded-sm border border-navy/10 bg-white px-2.5 py-1">
              Mode: {activeCriteria.intent}
            </span>
            <span className="rounded-sm border border-navy/10 bg-white px-2.5 py-1">
              Location: {selectedLocationLabel}
            </span>
            <span className="rounded-sm border border-navy/10 bg-white px-2.5 py-1">
              Category: {effectiveInterest}
            </span>
          </div>
        )}

        {/* Verified Inventory or Honest Empty State */}
        {filteredListings.length === 0 ? (
          <div className="mt-10 overflow-hidden rounded-md border border-navy/12 bg-surface">
            <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-navy uppercase">
                  Direct Consultation Inventory
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy sm:text-3xl">
                  Public Online Inventory Is Currently Shared Upon Direct
                  Verification
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  To ensure you never encounter outdated availability or
                  misleading asking prices, Vrindavan Properties does not
                  display placeholder listings. Current verified options
                  matching{" "}
                  <strong className="font-semibold text-navy">
                    {effectiveInterest}
                  </strong>{" "}
                  in{" "}
                  <strong className="font-semibold text-navy">
                    {selectedLocationLabel}
                  </strong>{" "}
                  are shared directly after confirming your requirements.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestConsultation({
                        location:
                          selectedLocationLabel === "All Braj Locations"
                            ? "Flexible Across Braj Region"
                            : selectedLocationLabel,
                        interest: effectiveInterest,
                        message: prefillMessage,
                      })
                    }
                    className="inline-flex items-center justify-center rounded-sm bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy-dark"
                  >
                    Fill Inquiry Form
                  </button>
                  <Link
                    href={matchingGuide.href}
                    className="inline-flex items-center justify-center rounded-sm border border-navy bg-white px-5 py-3 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:bg-navy hover:text-white"
                  >
                    {matchingGuide.label}
                  </Link>
                  <a
                    href={buildWhatsAppUrl(prefillMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-sm border border-gold/60 bg-gold/15 px-5 py-3 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:bg-gold/25"
                  >
                    WhatsApp Options
                  </a>
                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    className="text-xs font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold"
                  >
                    Call {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-md border border-navy/10 bg-white p-6 shadow-xs">
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                    Explore Dedicated Guides
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Browse property categories or regional hubs while preparing
                    your consultation:
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li>
                      <Link
                        href="/residential-plots-in-vrindavan"
                        className="flex items-center justify-between text-navy transition-colors hover:text-gold"
                      >
                        <span>Residential Plots in Vrindavan</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/flats-in-vrindavan"
                        className="flex items-center justify-between text-navy transition-colors hover:text-gold"
                      >
                        <span>Flats &amp; Apartments in Vrindavan</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/houses-for-sale-in-vrindavan"
                        className="flex items-center justify-between text-navy transition-colors hover:text-gold"
                      >
                        <span>Independent Houses in Vrindavan</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sell-property-in-vrindavan"
                        className="flex items-center justify-between text-navy transition-colors hover:text-gold"
                      >
                        <span>List / Sell Your Property</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredListings.map((listing) => (
              <article
                key={listing.id}
                className="group flex flex-col overflow-hidden rounded-md border border-navy/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={listing.image}
                    alt={listing.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-navy sm:text-2xl">
                    {listing.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {listing.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-5">
                    <p className="text-sm font-semibold text-navy">
                      {listing.priceDisplay}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onRequestConsultation({
                          location: listing.locality,
                          interest: listing.category,
                          message: `I would like verified details regarding ${listing.title} (${listing.locality}).`,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-sm border border-navy px-4 py-2 text-xs font-semibold tracking-wide text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
