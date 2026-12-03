import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SEO_PAGES } from "@/data/seoPages";
import { createPageMetadata } from "@/lib/seo";

const pageConfig = SEO_PAGES["properties-in-govardhan"];

export const metadata = createPageMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: `/${pageConfig.slug}`,
  keywords: pageConfig.keywords,
  image: pageConfig.heroImage,
  imageAlt: pageConfig.heroImageAlt,
});

export default function PropertiesInGovardhanPage() {
  return <SeoLandingTemplate config={pageConfig} />;
}
