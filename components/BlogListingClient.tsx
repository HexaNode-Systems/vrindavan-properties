"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
} from "@/data/blogPosts";

interface BlogListingClientProps {
  posts: BlogPost[];
}

export function BlogListingClient({ posts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [query, setQuery] = useState("");

  const featuredPost = posts.find((p) => p.featured) ?? posts[0];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "All" && post.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, query]);

  return (
    <div className="space-y-14">
      {/* Featured Article */}
      {featuredPost && selectedCategory === "All" && !query.trim() && (
        <article className="overflow-hidden rounded-md border border-navy/12 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="relative min-h-[260px] overflow-hidden bg-navy-dark lg:col-span-6 lg:min-h-[360px]"
            >
              <Image
                src={featuredPost.image}
                alt={featuredPost.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-sm bg-gold px-3 py-1 text-[11px] font-semibold tracking-wider text-navy-dark uppercase">
                Featured Guide
              </span>
            </Link>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="font-semibold text-gold uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <time dateTime={featuredPost.publishedAt}>
                    {featuredPost.publishedAt}
                  </time>
                  <span aria-hidden="true">&middot;</span>
                  <span>{featuredPost.readingTime}</span>
                </div>

                <h2 className="mt-4 font-serif text-2xl font-semibold leading-snug text-navy sm:text-3xl">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="transition-colors hover:text-gold"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
                <div>
                  <p className="text-xs font-semibold text-navy">
                    {featuredPost.authorName}
                  </p>
                  <p className="text-[11px] text-muted">
                    {featuredPost.authorRole}
                  </p>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy-dark"
                >
                  Read Full Guide &rarr;
                </Link>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Filters & Search Bar */}
      <div className="flex flex-col justify-between gap-5 rounded-md border border-navy/10 bg-white p-5 sm:p-6 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-navy text-white shadow-xs"
                    : "border border-navy/15 bg-surface text-foreground/80 hover:border-gold hover:text-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search property articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (e.g. registry, plots, Mathura)..."
            className="w-full rounded-sm border border-navy/15 bg-surface py-2.5 pl-10 pr-4 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
          />
          <svg
            className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Article Cards Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-md border border-navy/12 bg-white px-6 py-12 text-center">
          <h3 className="font-serif text-xl font-semibold text-navy">
            No Articles Match Your Search
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Try another keyword or clear your category filter to view all
            Vrindavan and Braj real estate guides.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-navy-dark"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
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
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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

                  <h2 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-gold">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs">
                  <span className="font-medium text-navy">
                    {post.authorName}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-semibold tracking-wider text-navy uppercase transition-colors hover:text-gold"
                  >
                    Read More &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
