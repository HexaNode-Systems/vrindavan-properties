import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from "@/data/siteContent";

function WhyIcon({ icon }: { icon: WhyChooseItem["icon"] }) {
  switch (icon) {
    case "consultation":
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
            d="M8 10h8M8 14h5m-9 6l2.5-2.5H19a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14z"
          />
        </svg>
      );
    case "transparent":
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
            d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4"
          />
        </svg>
      );
    case "guidance":
      return (
        <svg
          className="h-6 w-6 text-gold"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.5 9.5l-2 5-5 2 2-5 5-2z"
          />
        </svg>
      );
    case "service":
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
            d="M12 20.5s-7.5-4.5-7.5-10A4.5 4.5 0 0112 7.2a4.5 4.5 0 017.5 3.3c0 5.5-7.5 10-7.5 10z"
          />
        </svg>
      );
  }
}

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-navy py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
            The Vrindavan Standard
          </p>
          <h2
            id="why-choose-heading"
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Why Choose Us
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/75">
            Built on clarity, personal attention, and steady advisory support at
            every stage of your property decision.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group rounded-md border border-white/12 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/30 bg-navy-dark">
                <WhyIcon icon={item.icon} />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
