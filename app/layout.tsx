import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vrindavan Properties | Your Goal, Our Expertise",
  description:
    "Vrindavan Properties in Vrindavan, Uttar Pradesh provides personalized real estate consultation and transparent property guidance across residential, commercial, plot, and investment opportunities.",
  keywords: [
    "Vrindavan Properties",
    "Real Estate Agency Vrindavan",
    "Chaitanya Vihar Vrindavan Properties",
    "Residential Properties",
    "Commercial Properties",
    "Residential Plots",
    "Investment Properties",
    "Property Consultation",
  ],
  openGraph: {
    title: "Vrindavan Properties | Your Goal, Our Expertise",
    description:
      "Personalized real estate consultation and transparent assistance for residential, commercial, plot, and investment properties.",
    type: "website",
    locale: "en_US",
    siteName: "Vrindavan Properties",
    images: [
      {
        url: "/images/hero-residence.jpg",
        width: 1200,
        height: 675,
        alt: "Vrindavan Properties — Modern Architectural Residence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vrindavan Properties | Your Goal, Our Expertise",
    description:
      "Find a place where your future begins with personalized, transparent real estate consultation.",
    images: ["/images/hero-residence.jpg"],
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
      className={`${dmSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-gold/25 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
