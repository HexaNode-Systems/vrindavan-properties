import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blogPosts";
import {
  BUSINESS_CONTACT,
  SITE_URL,
  buildWhatsAppUrl,
} from "@/data/siteContent";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: "Article Not Found | Vrindavan Properties",
    };
  }

  return createPageMetadata({
    title: post.seoTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.authorName],
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = buildCanonicalUrl(`/blog/${post.slug}`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS_CONTACT.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${BUSINESS_CONTACT.logo}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema} />
      <Navbar />
      <main id="main-content" className="flex-1 bg-surface">
        {/* Article Header */}
        <section className="bg-navy-dark py-14 text-white sm:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              variant="dark"
              items={[
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-gold-light">
                <span className="rounded-sm border border-gold/40 bg-white/5 px-2.5 py-1 font-semibold tracking-wider uppercase">
                  {post.category}
                </span>
                <span>{post.readingTime}</span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  Published{" "}
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  Updated{" "}
                  <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <div className="mt-6 flex items-center gap-3 text-sm text-white/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-navy font-serif text-sm font-semibold text-gold">
                  {post.authorName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{post.authorName}</p>
                  <p className="text-xs text-white/70">{post.authorRole}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-md border border-navy/10 bg-white shadow-sm">
              <div className="relative aspect-[16/8] w-full bg-navy-dark">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12">
                {/* Main Prose */}
                <div className="space-y-8 lg:col-span-8">
                  <div className="space-y-4 border-b border-navy/10 pb-6 text-base leading-relaxed text-foreground/90 sm:text-lg">
                    {post.intro.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {post.sections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-24 space-y-4"
                    >
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {section.heading}
                      </h2>

                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-relaxed text-muted"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {section.bullets && (
                        <ul className="space-y-2.5 rounded-sm border border-navy/10 bg-surface p-5 text-sm leading-relaxed text-foreground/90">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.subsections?.map((sub) => (
                        <div key={sub.heading} className="space-y-3 pt-2">
                          <h3 className="font-serif text-lg font-semibold text-navy">
                            {sub.heading}
                          </h3>
                          {sub.paragraphs.map((sp) => (
                            <p
                              key={sp}
                              className="text-base leading-relaxed text-muted"
                            >
                              {sp}
                            </p>
                          ))}
                          {sub.bullets && (
                            <ul className="space-y-2 pl-1 text-sm leading-relaxed text-foreground/85">
                              {sub.bullets.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </section>
                  ))}

                  {/* Key Takeaways */}
                  <div className="rounded-md border border-gold/45 bg-surface p-6">
                    <h2 className="font-serif text-xl font-semibold text-navy">
                      Key Buyer &amp; Verification Takeaways
                    </h2>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                      {post.keyTakeaways.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-navy/10 pt-3 text-xs text-muted">
                      Note: Real estate regulations, stamp duty rates, circle
                      rates, and planning approvals in Uttar Pradesh should
                      always be independently verified with official portals
                      (IGRS UP, UP Bhulekh, MVDA, UP RERA) and a qualified local
                      property advocate prior to transaction.
                    </p>
                  </div>
                </div>

                {/* Sidebar */}
                <aside className="space-y-6 lg:col-span-4">
                  <div className="rounded-md border border-navy/10 bg-surface p-5">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                      In This Article
                    </p>
                    <ul className="mt-3 space-y-2 text-sm">
                      {post.sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="text-navy/85 transition-colors hover:text-gold"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md bg-navy p-6 text-white">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
                      Need Property Guidance?
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold">
                      Speak With Vrindavan Properties
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                      Connect directly with {BUSINESS_CONTACT.founder.name} and
                      our Chaitanya Vihar office for verified property guidance
                      across Vrindavan, Mathura, Govardhan, and Barsana.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Vrindavan Properties, I just read "${post.title}" and would like to discuss property options.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-sm bg-gold px-4 py-2.5 text-xs font-semibold tracking-wider text-navy-dark uppercase transition-colors hover:bg-gold-light"
                      >
                        WhatsApp Enquiry
                      </a>
                      <a
                        href={BUSINESS_CONTACT.phoneHref}
                        className="inline-flex items-center justify-center rounded-sm border border-white/30 px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-gold"
                      >
                        Call {BUSINESS_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-md border border-navy/10 bg-surface p-5">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                      Related Pages
                    </p>
                    <div className="mt-3 space-y-3">
                      {post.relatedLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block rounded-sm border border-navy/10 bg-white p-3.5 transition-colors hover:border-gold"
                        >
                          <p className="text-xs font-semibold text-navy">
                            {link.label} &rarr;
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {link.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>

            {/* More Articles */}
            <div className="mt-14">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  More Property Guides
                </h2>
                <Link
                  href="/blog"
                  className="text-xs font-semibold tracking-wider text-navy uppercase underline decoration-gold underline-offset-4 hover:text-gold"
                >
                  All Articles
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/blog/${other.slug}`}
                    className="group rounded-md border border-navy/10 bg-white p-5 shadow-xs transition-all hover:border-gold/50 hover:shadow-md"
                  >
                    <p className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                      {other.category}
                    </p>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-navy group-hover:text-gold">
                      {other.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted">
                      {other.readingTime} &middot; {other.publishedAt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
