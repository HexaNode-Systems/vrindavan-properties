import Image from "next/image";
import Link from "next/link";
import { BUSINESS_CONTACT } from "@/data/siteContent";

interface FounderSectionProps {
  showAboutLink?: boolean;
}

const FOUNDER_PRINCIPLES = [
  {
    title: "Customer-Oriented Guidance",
    text: "Every property search begins with listening carefully to your family goals, purpose, and budget comfort.",
  },
  {
    title: "Transparent Communication",
    text: "Straightforward conversations on locality surroundings, practical access, and verification checkpoints.",
  },
  {
    title: "Buyer & Seller Support Across Braj",
    text: "Attentive coordination across Vrindavan, Mathura, Govardhan, and Barsana from first enquiry through site visits.",
  },
] as const;

export function FounderSection({ showAboutLink = true }: FounderSectionProps) {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-md border border-gold/35 bg-surface/60"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-navy-dark shadow-xl">
                <Image
                  src={BUSINESS_CONTACT.founder.image}
                  alt={BUSINESS_CONTACT.founder.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-dark/85 via-navy-dark/35 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                    Leadership
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold">
                    {BUSINESS_CONTACT.founder.name}
                  </p>
                  <p className="text-xs text-white/80">
                    {BUSINESS_CONTACT.founder.designation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Meet the Founder
            </p>
            <h2
              id="founder-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl"
            >
              {BUSINESS_CONTACT.founder.name} &mdash;{" "}
              <span className="text-navy/85">
                {BUSINESS_CONTACT.founder.designation}
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Founded with a commitment to steady, trustworthy consultation,
              Vrindavan Properties guides buyers and property owners across the
              Braj region with clarity and personal accountability.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Under the direction of {BUSINESS_CONTACT.founder.name}, the firm
              prioritizes honest conversations over rushed sales—helping
              families, devotees, and property sellers explore opportunities in
              Vrindavan, Mathura, Govardhan, and Barsana with clear local
              understanding.
            </p>

            <div className="mt-8 space-y-4 border-t border-navy/10 pt-7">
              {FOUNDER_PRINCIPLES.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Speak With Us on WhatsApp
              </a>
              {showAboutLink && (
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-sm border border-navy/20 bg-surface px-6 py-3 text-sm font-semibold tracking-wide text-navy transition-all duration-200 hover:border-gold hover:bg-white"
                >
                  About Vrindavan Properties
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
