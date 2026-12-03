import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SEO_PAGES } from "@/data/seoPages";
import { createPageMetadata } from "@/lib/seo";

const pageConfig = SEO_PAGES["residential-plots-in-vrindavan"];

export const metadata = createPageMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: `/${pageConfig.slug}`,
  keywords: pageConfig.keywords,
  image: pageConfig.heroImage,
  imageAlt: pageConfig.heroImageAlt,
});

export default function ResidentialPlotsInVrindavanPage() {
  return <SeoLandingTemplate config={pageConfig} />;
}
