import { HOW_IT_WORKS_STEPS } from "@/data/siteContent";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Advisory Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            A clear, structured four-step journey designed to make finding the
            right property effortless and transparent.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            className="absolute left-8 right-8 top-8 hidden h-px bg-navy/15 lg:block"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-md border border-navy/10 bg-white p-7 shadow-xs transition-all duration-300 hover:border-gold/45 hover:shadow-md"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-sm bg-navy font-serif text-lg font-semibold text-gold shadow-xs">
                  {item.step}
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
