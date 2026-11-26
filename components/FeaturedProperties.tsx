"use client";

import Image from "next/image";
import {
  DEMO_LISTINGS,
  PROPERTY_TYPE_OPTIONS,
  type DemoListing,
  type PropertyCategoryType,
  type SearchCriteria,
} from "@/data/siteContent";

interface FeaturedPropertiesProps {
  activeCriteria: SearchCriteria | null;
  selectedCategory: PropertyCategoryType;
  onSelectCategory: (category: PropertyCategoryType) => void;
  onResetFilters: () => void;
  onEnquireListing: (listing: DemoListing) => void;
}

export function FeaturedProperties({
  activeCriteria,
  selectedCategory,
  onSelectCategory,
  onResetFilters,
  onEnquireListing,
}: FeaturedPropertiesProps) {
  const filteredListings = DEMO_LISTINGS.filter((item) => {
    if (selectedCategory !== "All" && item.category !== selectedCategory) {
      return false;
    }
    if (activeCriteria) {
      if (
        activeCriteria.intent === "Commercial" &&
        item.intent !== "Commercial" &&
        item.category !== "Commercial Properties"
      ) {
        return false;
      }
      if (
        activeCriteria.intent === "Rent" &&
        item.intent !== "Rent" &&
        selectedCategory === "All" &&
        activeCriteria.propertyType === "All"
      ) {
        return false;
      }
      if (
        activeCriteria.location !== "all" &&
        item.locationFilterKey !== activeCriteria.location
      ) {
        return false;
      }
      if (
        activeCriteria.budget !== "all" &&
        item.budgetTier !== activeCriteria.budget
      ) {
        return false;
      }
    }
    return true;
  });

  const hasActiveFilters =
    selectedCategory !== "All" || activeCriteria !== null;

  return (
    <section
      id="properties"
      aria-labelledby="featured-properties-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Curated Portfolio Preview
            </p>
            <h2
              id="featured-properties-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Featured Properties
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Explore sample property formats across our core advisory segments.
              Verified live opportunities are shared directly following a
              personal consultation.
            </p>
          </div>

          <div className="rounded-sm border border-gold/40 bg-surface px-4 py-3 text-xs leading-relaxed text-navy">
            <span className="font-semibold uppercase tracking-wider text-gold">
              Demonstration Notice:
            </span>{" "}
            Sample showcase cards below illustrate layout and categories until
            verified property inventory and pricing are supplied.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 pb-5">
          <div
            role="group"
            aria-label="Filter demonstration properties by category"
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
              Reset All Filters
            </button>
          )}
        </div>

        {activeCriteria && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-sm bg-surface px-4 py-2.5 text-xs text-foreground/85">
            <span className="font-semibold text-navy">Active Search:</span>
            <span className="rounded-sm bg-white px-2.5 py-1 border border-navy/10">
              Mode: {activeCriteria.intent}
            </span>
            {activeCriteria.location !== "all" && (
              <span className="rounded-sm bg-white px-2.5 py-1 border border-navy/10">
                Zone Filter Applied
              </span>
            )}
            {activeCriteria.budget !== "all" && (
              <span className="rounded-sm bg-white px-2.5 py-1 border border-navy/10">
                Budget Filter Applied
              </span>
            )}
          </div>
        )}

        {/* Listings Grid */}
        {filteredListings.length === 0 ? (
          <div className="mt-10 rounded-md border border-navy/12 bg-surface px-6 py-12 text-center">
            <p className="font-serif text-xl font-semibold text-navy">
              No Demonstration Cards Match This Exact Filter Combination
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
              Only illustrative demonstration cards are displayed here. Share
              your exact requirements via the enquiry form below or reset
              filters to view all sample cards.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center justify-center rounded-sm bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-dark"
            >
              Show All Sample Listings
            </button>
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
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/55 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-sm bg-navy/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
                      Demo Listing
                    </span>
                    <span className="rounded-sm bg-gold px-3 py-1 text-[11px] font-semibold tracking-wider text-navy-dark uppercase">
                      {listing.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <svg
                        className="h-3.5 w-3.5 text-gold-light"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                      {listing.locationLabel}
                    </span>
                    <span className="rounded-sm bg-white/15 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs">
                      {listing.intent}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-navy sm:text-2xl">
                      {listing.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {listing.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {listing.specs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-sm border border-navy/10 bg-surface px-3 py-1 text-xs font-medium text-foreground/85"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                        Illustrative Sample
                      </p>
                      <p className="text-sm font-semibold text-navy">
                        {listing.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onEnquireListing(listing)}
                      className="inline-flex items-center gap-2 rounded-sm border border-navy bg-transparent px-4 py-2 text-xs font-semibold tracking-wide text-navy transition-all duration-200 hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      Request Verified Options
                      <svg
                        className="h-3.5 w-3.5"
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
