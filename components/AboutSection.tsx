import Image from "next/image";
import Link from "next/link";

const ABOUT_PILLARS = [
  {
    title: "Client-First Advisory",
    text: "Every property search begins with your personal goals, practical priorities, and long-term family comfort.",
  },
  {
    title: "Uncompromising Transparency",
    text: "Clear, candid guidance on locality surroundings, verification steps, and next steps without pressure.",
  },
  {
    title: "Buy & Sell Coordination Across Braj",
    text: "Attentive assistance for buyers and sellers across Vrindavan, Mathura, Govardhan, and Barsana.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-white shadow-xl">
                <Image
                  src="/images/about-interior.jpg"
                  alt="Serene residential living room and private consultation lounge in Vrindavan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 rounded-sm border-l-2 border-gold bg-white px-5 py-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs sm:shadow-lg">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Our Philosophy
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-navy">
                  &ldquo;Your Goal, Our Expertise&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              About Vrindavan Properties
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl"
            >
              Thoughtful Real Estate Guidance Built Around Your Trust
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              At Vrindavan Properties, we understand that buying or selling a
              home, apartment, or residential plot in the Braj region is an
              important milestone. Our approach prioritizes attentive listening,
              practical locality insight, and complete transparency so every
              decision feels calm and well-informed.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Based in Chaitanya Vihar, Vrindavan, we focus on clear
              communication—sharing genuine availability, encouraging thorough
              document checks, and supporting both local and outstation clients
              step by step.
            </p>

            <div className="mt-8 space-y-4 border-t border-navy/10 pt-7">
              {ABOUT_PILLARS.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold"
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

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/buy-property-in-vrindavan"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Explore Buyer Advisory
              </Link>
              <Link
                href="/sell-property-in-vrindavan"
                className="inline-flex items-center gap-2 rounded-sm border border-navy/20 bg-white px-6 py-3 text-sm font-semibold tracking-wide text-navy transition-all duration-200 hover:border-gold"
              >
                Sell Your Property
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
