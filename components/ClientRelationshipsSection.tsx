import Link from "next/link";
import { CLIENT_RELATIONSHIPS } from "@/data/siteContent";

export function ClientRelationshipsSection() {
  return (
    <section
      id="client-relationships"
      aria-labelledby="client-relationships-heading"
      className="border-t border-navy/8 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Trust &amp; Relationships
            </p>
            <h2
              id="client-relationships-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Our Client Relationships
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Long-term trust is built one conversation at a time. Below are
              authorized client names associated with Vrindavan Properties,
              shared respectfully without fabricated quotes or unverified ratings.
            </p>
          </div>

          <div className="rounded-sm border border-navy/12 bg-surface px-4 py-3 text-xs leading-relaxed text-navy">
            <span className="font-semibold uppercase tracking-wider text-gold">
              Integrity Policy:
            </span>{" "}
            Written client reviews are published only when directly submitted
            and approved by the client.
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {CLIENT_RELATIONSHIPS.map((client) => (
            <article
              key={client.id}
              className="group flex flex-col justify-between rounded-md border border-navy/12 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-white hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-sm bg-navy font-serif text-xl font-semibold text-gold transition-colors duration-300 group-hover:bg-navy-dark"
                  >
                    {client.name.charAt(0)}
                  </div>
                  <span className="rounded-sm border border-gold/40 bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wider text-navy uppercase">
                    Verified Association
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-navy">
                  {client.name}
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                  {client.label}
                </p>
              </div>

              <div className="mt-6 border-t border-navy/10 pt-4 text-xs leading-relaxed text-muted">
                Connected with Vrindavan Properties for transparent real estate
                consultation in the Braj region.
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-md border border-navy/10 bg-surface px-6 py-5">
          <p className="text-sm text-foreground/85">
            Looking for direct property consultation in Vrindavan, Mathura,
            Govardhan, or Barsana?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-navy-dark"
          >
            Schedule a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
