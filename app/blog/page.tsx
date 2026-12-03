import { BlogListingClient } from "@/components/BlogListingClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { BLOG_POSTS } from "@/data/blogPosts";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "Vrindavan & Braj Real Estate Blog | Buyer Guides, Registry & Locality Insights",
  description:
    "Read original, practical real estate articles on buying property in Vrindavan, Mathura, Govardhan, and Barsana—including UP documents, registry process, and flats vs plots.",
  path: "/blog",
  keywords: [
    "Vrindavan real estate blog",
    "Property buying guide Vrindavan",
    "Uttar Pradesh property registry guide",
    "Vrindavan Properties blog",
  ],
  image: "/images/property-residential.jpg",
  imageAlt: "Vrindavan Properties editorial blog and Braj buyer guides",
});

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-surface">
        <section className="bg-navy-dark py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              variant="dark"
              items={[
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
              ]}
            />
            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                Editorial Knowledge Base
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Vrindavan &amp; Braj Real Estate Guides
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Original, practical articles covering Vrindavan neighborhoods,
                Uttar Pradesh property documentation, registry steps, and local
                guides for Mathura, Govardhan, and Barsana.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BlogListingClient posts={BLOG_POSTS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
