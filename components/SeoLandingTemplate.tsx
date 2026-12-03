import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { getBlogPostBySlug } from "@/data/blogPosts";
import { SEO_PAGES, type SeoPageConfig } from "@/data/seoPages";
import { BUSINESS_CONTACT, buildWhatsAppUrl } from "@/data/siteContent";
import { buildFaqSchema } from "@/lib/seo";

interface SeoLandingTemplateProps {
  config: SeoPageConfig;
}

export function SeoLandingTemplate({ config }: SeoLandingTemplateProps) {
  const relatedPages = config.relatedPageSlugs
    .map((slug) => SEO_PAGES[slug])
    .filter((item): item is SeoPageConfig => Boolean(item));

  const relatedBlogs = config.relatedBlogSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item) => Boolean(item));

  return (
    <>
      <JsonLd data={buildFaqSchema(config.faqs)} />
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-navy-dark py-16 text-white sm:py-20 lg:py-24">
          <Image
            src={config.heroImage}
            alt={config.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-navy/75"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              variant="dark"
              items={[
                { name: "Home", path: "/" },
                { name: "Properties", path: "/properties" },
                { name: config.breadcrumbLabel, path: `/${config.slug}` },
              ]}
            />

            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                {config.eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {config.h1}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {config.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(config.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-navy-dark shadow-md transition-colors hover:bg-gold-light"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center rounded-sm border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xs transition-colors hover:border-gold hover:bg-white/15"
                >
                  Call {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-sm border border-gold/50 px-5 py-3.5 text-sm font-semibold tracking-wide text-gold-light transition-colors hover:bg-white/10 hover:text-white"
                >
                  Share Your Requirement
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Regional Context */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                  Advisory Perspective
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy">
                  {config.overviewHeading}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                  {config.overviewParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-md border border-navy/12 bg-surface p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                    Verified Inventory Note
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                    Transparent Availability Without Placeholder Prices
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    We do not display fictional listings or unverified rate
                    claims. Connect with our office in Chaitanya Vihar to
                    discuss genuine verified options aligned with your timeline
                    and budget.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={buildWhatsAppUrl(config.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy-dark"
                    >
                      Request Verified Options
                    </a>
                    <Link
                      href="/properties"
                      className="inline-flex items-center justify-center rounded-sm border border-navy/20 bg-white px-5 py-3 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold"
                    >
                      Open Requirement Finder
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Grid */}
        <section className="border-y border-navy/8 bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                Key Considerations
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy">
                {config.highlightsHeading}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {config.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-md border border-navy/10 bg-white p-7 shadow-xs transition-all duration-300 hover:border-gold/50 hover:shadow-md"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-navy font-serif text-sm font-semibold text-gold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verification Checklist */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-md border border-navy/12 bg-navy p-8 text-white sm:p-10 lg:p-12">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                  Due Diligence Standard
                </p>
                <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {config.checklistHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  {config.checklistIntro}
                </p>
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {config.checklistItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-white/12 bg-white/5 p-4 text-sm leading-relaxed text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-navy/8 bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy">
                Common Questions &amp; Honest Answers
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {config.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-md border border-navy/10 bg-white p-6 shadow-xs"
                >
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links: Related Guides & Articles */}
        <section className="border-t border-navy/8 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Explore Related Pages
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  More Braj Property Advisory Pages
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {relatedPages.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/${rel.slug}`}
                      className="rounded-sm border border-navy/12 bg-surface px-4 py-3.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:bg-white"
                    >
                      {rel.breadcrumbLabel} &rarr;
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Recommended Reading
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  Helpful Property Guides
                </h2>
                <div className="mt-6 space-y-3">
                  {relatedBlogs.map(
                    (post) =>
                      post && (
                        <Link
                          key={post.slug}
                          href={`/blog/${post.slug}`}
                          className="block rounded-sm border border-navy/12 bg-surface px-4 py-3.5 transition-colors hover:border-gold hover:bg-white"
                        >
                          <p className="text-sm font-semibold text-navy">
                            {post.title}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {post.readingTime} &middot; {post.category}
                          </p>
                        </Link>
                      )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pre-configured Contact & Enquiry Form */}
        <ContactSection
          defaultLocation={config.defaultLocation}
          defaultIntent={config.defaultIntent}
          interest={config.defaultInterest}
          heading={`Enquire About ${config.breadcrumbLabel}`}
        />
      </main>
      <Footer />
    </>
  );
}
