import { TRUST_INDICATORS } from "@/data/siteContent";

function PillarIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        className="h-6 w-6 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3L3 8v13h18V8l-9-5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 21v-6h6v6"
        />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg
        className="h-6 w-6 text-gold"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    );
  }
  return (
    <svg
      className="h-6 w-6 text-gold"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h10M4 18h6"
      />
      <circle cx="17.5" cy="15.5" r="3.5" />
    </svg>
  );
}

export function TrustIndicators() {
  return (
    <section
      aria-label="Our Advisory Pillars"
      className="border-b border-navy/10 bg-surface py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {TRUST_INDICATORS.map((item, idx) => (
            <div
              key={item.title}
              className="group flex items-start gap-4 rounded-sm border border-transparent bg-white p-6 shadow-xs transition-all duration-300 hover:border-gold/35 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy text-gold transition-colors duration-300 group-hover:bg-navy-dark">
                <PillarIcon index={idx} />
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-navy">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
