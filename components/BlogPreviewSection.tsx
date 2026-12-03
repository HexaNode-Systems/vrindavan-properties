import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogPosts";

export function BlogPreviewSection() {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="insights"
      aria-labelledby="blog-preview-heading"
      className="border-t border-navy/8 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Editorial Knowledge Base
            </p>
            <h2
              id="blog-preview-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Vrindavan &amp; Braj Property Guides
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Practical articles covering locality selection, Uttar Pradesh
              documentation, registry steps, and residential evaluation without
              market hype.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-sm border border-navy/20 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold hover:bg-navy hover:text-white"
          >
            Read All Articles
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {previewPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-md border border-navy/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-navy-dark"
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-sm bg-navy/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-gold-light uppercase backdrop-blur-xs">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 text-xs text-muted">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span aria-hidden="true">&middot;</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-gold">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs">
                  <span className="font-medium text-navy">
                    By {post.authorName}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-semibold tracking-wider text-navy uppercase transition-colors hover:text-gold"
                  >
                    Read Guide &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
