import Image from "next/image";
import Link from "next/link";

const ABOUT_PILLARS = [
  {
    title: "Client-First Advisory",
    text: "Every property search begins with your personal goals, practical priorities, and long-term comfort.",
  },
  {
    title: "Uncompromising Transparency",
    text: "Clear, candid guidance on property merits, surroundings, and next steps without pressure.",
  },
  {
    title: "Dedicated End-to-End Guidance",
    text: "Attentive coordination from initial brief and curated shortlisting through visits and consultation.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-surface shadow-xl">
                <Image
                  src="/images/about-interior.jpg"
                  alt="Serene luxury residential living room and private consultation lounge"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                className="mt-4 rounded-sm border-l-2 border-gold bg-surface px-5 py-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs sm:bg-white/95 sm:shadow-lg sm:backdrop-blur-xs"
              >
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
              At Vrindavan Properties, we understand that acquiring a home,
              commercial workspace, or land parcel is a defining milestone. Our
              approach combines attentive consultation, structured market
              understanding, and complete transparency so every decision feels
              informed and unhurried.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Rather than overwhelming you with unverified listings, we focus on
              listening carefully, shortlisting spaces that truly align with
              your brief, and supporting you with clarity from the first
              conversation onward.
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

            <div className="mt-8">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Schedule a Consultation
                <svg
                  className="h-4 w-4 text-gold"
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
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
