import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title:
    "Contact Vrindavan Properties | General Inquiry & Sell Property Forms",
  description:
    "Contact Vrindavan Properties (Owner: Satyam Shukla) at Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Vrindavan, UP 281121. Submit a General Property Inquiry or List / Sell Your Property.",
  path: "/contact",
  keywords: [
    "Contact Vrindavan Properties",
    "Vrindavan Properties phone number",
    "Satyam Shukla Vrindavan Properties",
    "Chaitanya Vihar Vrindavan property consultant",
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
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Contact Vrindavan Properties
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Connect with Satyam Shukla and our Chaitanya Vihar office by
                phone, WhatsApp, email, or submit either our General Property
                Inquiry or List / Sell Your Property form below.
              </p>
            </div>
          </div>
        </section>

        <ContactSection
          showBothForms
          heading="Send a General or Property Selling Inquiry"
          subheading="Visit us at Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Vrindavan, or submit the form that matches your need."
        />
      </main>
      <Footer />
    </>
  );
}
