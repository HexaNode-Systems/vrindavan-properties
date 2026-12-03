import { LandingPageClient } from "@/components/LandingPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "Vrindavan Properties | Real Estate & Property Consultant in Vrindavan",
  description:
    "Trusted real estate consultancy in Vrindavan, UP. Explore personalized guidance for residential plots, flats, houses, and buy/sell property enquiries in Vrindavan, Mathura, Govardhan, and Barsana.",
  path: "/",
  keywords: [
    "Vrindavan Properties",
    "Property in Vrindavan",
    "Real Estate in Vrindavan",
    "Property Dealer in Vrindavan",
    "Property for Sale in Vrindavan",
    "Property Consultant in Vrindavan",
    "Residential Property in Vrindavan",
    "Residential Plots in Vrindavan",
    "Flats for Sale in Vrindavan",
    "Property Investment in Vrindavan",
  ],
});

export default function Home() {
  return <LandingPageClient />;
}
