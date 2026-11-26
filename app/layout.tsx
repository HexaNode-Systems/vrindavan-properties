import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vrindavan Properties | Thoughtful spaces, new beginnings",
    template: "%s | Vrindavan Properties",
  },
  description:
    "Explore residential and commercial property concepts with Vrindavan Properties. Sample website content; verified listings and contact details are to be added.",
  openGraph: {
    title: "Vrindavan Properties | Thoughtful spaces, new beginnings",
    description:
      "A thoughtful approach to exploring residential and commercial spaces.",
    siteName: "Vrindavan Properties",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
