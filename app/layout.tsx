import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ScrollManager } from "@/components/ScrollManager";
import { BUSINESS_CONTACT, SITE_URL } from "@/data/siteContent";
import {
  buildOrganizationSchema,
  buildRealEstateAgentSchema,
  buildWebSiteSchema,
} from "@/lib/seo";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../fonts/SpaceGrotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

const googleVerificationToken =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Vrindavan Properties | Property Consultant & Real Estate in Vrindavan",
  description:
    "Vrindavan Properties provides personalized real estate consultation for residential plots, flats, and houses across Vrindavan, Mathura, Govardhan, and Barsana. Your Goal, Our Expertise.",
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
  alternates: {
    canonical: SITE_URL,
  },
  ...(googleVerificationToken
    ? {
        verification: {
          google: googleVerificationToken,
        },
      }
    : {}),
  openGraph: {
    title:
      "Vrindavan Properties | Property Consultant & Real Estate in Vrindavan",
    description:
      "Personalized real estate consultation for residential plots, flats, and independent homes in Vrindavan, Mathura, Govardhan, and Barsana.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONTACT.legalName,
    images: [
      {
        url: `${SITE_URL}/images/hero-residence.jpg`,
        width: 1200,
        height: 675,
        alt: "Vrindavan Properties — Architectural Residence in Vrindavan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vrindavan Properties | Your Goal, Our Expertise",
    description:
      "Trusted property consultation across Vrindavan, Mathura, Govardhan, and Barsana.",
    images: [`${SITE_URL}/images/hero-residence.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-foreground font-sans selection:bg-gold/25 selection:text-navy">
        <ScrollManager />
        <JsonLd
          data={[
            buildOrganizationSchema(),
            buildRealEstateAgentSchema(),
            buildWebSiteSchema(),
          ]}
        />
        {children}
        <FloatingWhatsAppButton />
        <MobileStickyBar />

        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
