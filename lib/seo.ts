import type { Metadata } from "next";
import { BUSINESS_CONTACT, SITE_URL } from "@/data/siteContent";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-residence.jpg",
  imageAlt = "Vrindavan Properties — Trusted Real Estate Consultancy in Vrindavan",
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_CONTACT.legalName,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_CONTACT.legalName,
    url: SITE_URL,
    email: BUSINESS_CONTACT.adminEmail,
    logo: `${SITE_URL}${BUSINESS_CONTACT.logo}`,
    founder: {
      "@type": "Person",
      name: BUSINESS_CONTACT.founder.name,
      jobTitle: "Owner",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONTACT.phoneSchema,
      email: BUSINESS_CONTACT.adminEmail,
      contactType: "customer service",
      areaServed: ["Vrindavan", "Mathura", "Govardhan", "Barsana"],
      availableLanguage: ["en", "hi"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Chaitanya Vihar",
      addressLocality: "Vrindavan",
      addressRegion: "Uttar Pradesh",
      postalCode: "281121",
      addressCountry: "IN",
    },
  };
}

export function buildRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#localbusiness`,
    name: BUSINESS_CONTACT.legalName,
    description:
      "Real estate consultancy in Vrindavan, Uttar Pradesh providing personalized guidance for residential plots, flats, houses, and property buying or selling across Vrindavan, Mathura, Govardhan, and Barsana.",
    url: SITE_URL,
    telephone: BUSINESS_CONTACT.phoneSchema,
    email: BUSINESS_CONTACT.adminEmail,
    image: `${SITE_URL}${BUSINESS_CONTACT.logo}`,
    logo: `${SITE_URL}${BUSINESS_CONTACT.logo}`,
    founder: {
      "@type": "Person",
      name: BUSINESS_CONTACT.founder.name,
      jobTitle: "Owner",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Chaitanya Vihar",
      addressLocality: "Vrindavan",
      addressRegion: "Uttar Pradesh",
      postalCode: "281121",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Vrindavan" },
      { "@type": "City", name: "Mathura" },
      { "@type": "Place", name: "Govardhan" },
      { "@type": "Place", name: "Barsana" },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS_CONTACT.legalName,
    url: SITE_URL,
    description:
      "Trusted real estate consultancy for Vrindavan, Mathura, Govardhan, and Barsana — Your Goal, Our Expertise.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
