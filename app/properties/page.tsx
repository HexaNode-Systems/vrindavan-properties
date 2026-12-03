import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PropertiesPageClient } from "@/components/PropertiesPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "Explore Properties in Vrindavan, Mathura, Govardhan & Barsana | Vrindavan Properties",
  description:
    "Explore verified property advisory for residential plots, flats, houses, and buy/sell services across Vrindavan, Mathura, Govardhan, and Barsana.",
  path: "/properties",
  keywords: [
    "Properties in Vrindavan",
    "Residential Plots in Vrindavan",
    "Flats for Sale in Vrindavan",
    "Houses for Sale in Vrindavan",
    "Vrindavan Properties",
  ],
  image: "/images/property-residential.jpg",
  imageAlt: "Residential architecture across Vrindavan and the Braj region",
});

export default function PropertiesPage() {
  return (
    <PropertiesPageClient
      breadcrumbs={
        <Breadcrumbs
          variant="dark"
          items={[
            { name: "Home", path: "/" },
            { name: "Properties", path: "/properties" },
          ]}
        />
      }
    />
  );
}
