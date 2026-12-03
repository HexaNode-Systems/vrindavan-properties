"use client";

import { useState } from "react";
import { BrajLocationsSection } from "@/components/BrajLocationsSection";
import { ContactSection } from "@/components/ContactSection";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PropertyCategories } from "@/components/PropertyCategories";
import type { PropertyCategoryType } from "@/data/siteContent";

export function PropertiesPageClient({
  breadcrumbs,
}: {
  breadcrumbs: React.ReactNode;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategoryType>("All");
  const [contactLocation, setContactLocation] = useState<string>("Vrindavan");
  const [contactInterest, setContactInterest] =
    useState<string>("Residential Plots");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactFormTab, setContactFormTab] = useState<"general" | "sell">(
    "general"
  );

  function handleRequestConsultation(prefill: {
    location: string;
    interest: string;
    message: string;
  }) {
    setContactLocation(prefill.location);
    setContactInterest(prefill.interest);
    setContactMessage(prefill.message);
    setContactFormTab("general");
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-navy-dark py-14 text-white sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {breadcrumbs}
            <div className="mt-6 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
                Property Portfolio &amp; Advisory
              </p>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Explore Properties Across Vrindavan &amp; the Braj Region
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Browse residential plots, flats, independent homes, and regional
                guides across Vrindavan, Mathura, Govardhan, and Barsana—or
                submit your exact requirements for verified consultation.
              </p>
            </div>
          </div>
        </section>

        <FeaturedProperties
          activeCriteria={null}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onResetFilters={() => setSelectedCategory("All")}
          onRequestConsultation={handleRequestConsultation}
        />

        <PropertyCategories />
        <BrajLocationsSection />

        <ContactSection
          defaultLocation={contactLocation}
          interest={contactInterest}
          message={contactMessage}
          activeFormTab={contactFormTab}
          onFormTabChange={setContactFormTab}
          heading="Share Your Property Requirements"
        />
      </main>
      <Footer />
    </>
  );
}
