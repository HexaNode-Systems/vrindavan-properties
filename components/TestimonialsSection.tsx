import { PLACEHOLDER_TESTIMONIALS } from "@/data/siteContent";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-navy/8 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Client Perspectives
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Client Testimonials
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              This section is structured to showcase verified client experiences
              upon publication.
            </p>
          </div>

          <div className="rounded-sm border border-gold/40 bg-surface px-4 py-3 text-xs leading-relaxed text-navy">
            <span className="font-semibold uppercase tracking-wider text-gold">
              Placeholder Structure:
            </span>{" "}
            Sample layout cards shown below; real customer reviews will be
            added once verified.
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-md border border-dashed border-navy/20 bg-surface/65 p-7 transition-colors duration-200 hover:border-gold/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-sm border border-gold/35 bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold uppercase">
                    Placeholder Review
                  </span>
                  <svg
                    className="h-6 w-6 text-gold/45"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                  </svg>
                </div>
                <p className="mt-5 text-sm italic leading-relaxed text-foreground/80">
                  &ldquo;{item.placeholderQuote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-navy/10 pt-4">
                <p className="font-serif text-base font-semibold text-navy">
                  {item.clientLabel}
                </p>
                <p className="mt-0.5 text-xs text-muted">{item.roleLabel}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
