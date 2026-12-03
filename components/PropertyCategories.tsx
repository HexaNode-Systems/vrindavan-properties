import Image from "next/image";
import Link from "next/link";
import { PROPERTY_CATEGORIES } from "@/data/siteContent";

export function PropertyCategories() {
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
            Property Categories We Advise On
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Focused consultation across residential plots, apartments,
            independent family homes, and long-term property decisions in
            Vrindavan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex flex-col overflow-hidden rounded-md border border-navy/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-dark">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/55 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                    {category.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-navy uppercase transition-colors group-hover:text-gold">
                  Explore Guide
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
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
