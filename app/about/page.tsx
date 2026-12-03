import { AboutSection } from "@/components/AboutSection";
import { BrajLocationsSection } from "@/components/BrajLocationsSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClientRelationshipsSection } from "@/components/ClientRelationshipsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";
import { Navbar } from "@/components/Navbar";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "About Vrindavan Properties | Founder Jitendra Kumar & Braj Advisory",
  description:
    "Learn about Vrindavan Properties, founded by Jitendra Kumar in Chaitanya Vihar, Vrindavan. Customer-oriented real estate consultation across Vrindavan, Mathura, Govardhan, and Barsana.",
  path: "/about",
  keywords: [
    "About Vrindavan Properties",
    "Jitendra Kumar Vrindavan Properties",
    "Property Consultant in Vrindavan",
    "Real Estate Consultancy Vrindavan",
  ],
  image: "/images/about-interior.jpg",
  imageAlt: "Vrindavan Properties consultation space and architectural interior",
});

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-navy-dark py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              variant="dark"
              items={[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
              ]}
            />
            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                Our Consultancy
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                About Vrindavan Properties
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Your Goal, Our Expertise &mdash; providing transparent,
                customer-oriented real estate consultation across Vrindavan,
                Mathura, Govardhan, and Barsana.
              </p>
            </div>
          </div>
        </section>

        <FounderSection showAboutLink={false} />
        <AboutSection />
        <WhyChooseUs />
        <BrajLocationsSection />
        <ClientRelationshipsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
