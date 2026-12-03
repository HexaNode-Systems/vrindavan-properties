import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SEO_PAGES } from "@/data/seoPages";
import { createPageMetadata } from "@/lib/seo";

const pageConfig = SEO_PAGES["sell-property-in-vrindavan"];

export const metadata = createPageMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: `/${pageConfig.slug}`,
  keywords: pageConfig.keywords,
  image: pageConfig.heroImage,
  imageAlt: pageConfig.heroImageAlt,
});

export default function SellPropertyInVrindavanPage() {
  return <SeoLandingTemplate config={pageConfig} />;
}
