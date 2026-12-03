import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogPosts";
import { ALL_SEO_PAGE_SLUGS } from "@/data/seoPages";
import { SITE_URL } from "@/data/siteContent";

const SITE_LAST_UPDATED = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/properties`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const seoLandingRoutes: MetadataRoute.Sitemap = ALL_SEO_PAGE_SLUGS.map(
    (slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...coreRoutes, ...seoLandingRoutes, ...blogRoutes];
}
