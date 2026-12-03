import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "Contact Vrindavan Properties | Chaitanya Vihar Office & WhatsApp Consultation",
  description:
    "Contact Vrindavan Properties at Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Vrindavan, UP 281121. Call or WhatsApp +91 9927744794 for buy/sell property consultation.",
  path: "/contact",
  keywords: [
    "Contact Vrindavan Properties",
    "Vrindavan Properties phone number",
    "Chaitanya Vihar Vrindavan property consultant",
    "Property Dealer in Vrindavan",
  ],
  image: "/images/about-interior.jpg",
  imageAlt: "Vrindavan Properties office consultation lounge",
});

export default function ContactPage() {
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
                { name: "Contact", path: "/contact" },
              ]}
            />
            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                Get in Touch
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Contact Vrindavan Properties
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Connect with Jitendra Kumar and our Chaitanya Vihar office by
                phone, WhatsApp, or in person for buy, sell, and Braj region
                property consultation.
              </p>
            </div>
          </div>
        </section>

        <ContactSection
          heading="Send a Buy, Sell, or Consultation Enquiry"
          subheading="Visit us at Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Vrindavan, or prepare your WhatsApp brief below."
        />
      </main>
      <Footer />
    </>
  );
}
