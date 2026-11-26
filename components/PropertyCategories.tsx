"use client";

import {
  PROPERTY_CATEGORIES,
  type PropertyCategoryType,
} from "@/data/siteContent";

interface PropertyCategoriesProps {
  onSelectCategory: (category: PropertyCategoryType) => void;
}

function CategoryGlyph({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"
          />
        </svg>
      );
    case 1:
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 21h18M5 21V5a1 1 0 011-1h7a1 1 0 011 1v16M14 9h4a1 1 0 011 1v11M8 8h2M8 12h2M8 16h2"
          />
        </svg>
      );
    case 2:
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 7l8-4 8 4-8 4-8-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 12l8 4 8-4M4 17l8 4 8-4"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 17l6-6 4 4 8-8"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 7h4v4"
          />
        </svg>
      );
  }
}

export function PropertyCategories({
  onSelectCategory,
}: PropertyCategoriesProps) {
  function handleCategoryClick(category: PropertyCategoryType) {
    onSelectCategory(category);
    const el = document.getElementById("properties");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-y border-navy/8 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Property Verticals
          </p>
          <h2
            id="categories-heading"
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Property Categories
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Focused expertise across four distinct property segments designed to
            match residential aspirations and commercial objectives.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className="group flex flex-col justify-between rounded-md border border-navy/10 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-lg"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-surface text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-gold">
                  <CategoryGlyph index={idx} />
                </div>
                <p className="mt-6 text-xs font-semibold tracking-wider text-gold uppercase">
                  {category.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCategoryClick(category.title)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-navy uppercase transition-colors group-hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
              >
                Explore Category
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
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
          ))}
        </div>
      </div>
    </section>
  );
}
