import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SEO_PAGES } from "@/data/seoPages";
import { createPageMetadata } from "@/lib/seo";

const pageConfig = SEO_PAGES["buy-property-in-vrindavan"];

export const metadata = createPageMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: `/${pageConfig.slug}`,
  keywords: pageConfig.keywords,
  image: pageConfig.heroImage,
  imageAlt: pageConfig.heroImageAlt,
});

export default function BuyPropertyInVrindavanPage() {
  return <SeoLandingTemplate config={pageConfig} />;
}
