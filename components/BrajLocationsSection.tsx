import Image from "next/image";
import Link from "next/link";
import { BRAJ_LOCATIONS } from "@/data/siteContent";

export function BrajLocationsSection() {
  return (
    <section
      id="locations"
      aria-labelledby="braj-locations-heading"
      className="bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Regional Coverage
            </p>
            <h2
              id="braj-locations-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Property Guidance Across the Braj Region
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Explore dedicated locality guides and buyer consultation across
              Vrindavan, Mathura, Govardhan, and Barsana.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-navy uppercase underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
          >
            View All Property Services
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
          {BRAJ_LOCATIONS.map((loc) => (
            <Link
              key={loc.id}
              href={loc.href}
              className="group flex flex-col overflow-hidden rounded-md border border-navy/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-dark">
                <Image
                  src={loc.image}
                  alt={loc.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/15 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    {loc.regionLabel}
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-white">
                    {loc.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <p className="text-sm leading-relaxed text-muted">
                  {loc.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-navy uppercase transition-colors group-hover:text-gold">
                  Explore {loc.name}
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
