"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustIndicators } from "@/components/TrustIndicators";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { PropertyCategories } from "@/components/PropertyCategories";
import { BrajLocationsSection } from "@/components/BrajLocationsSection";
import { FounderSection } from "@/components/FounderSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorks } from "@/components/HowItWorks";
import { ClientRelationshipsSection } from "@/components/ClientRelationshipsSection";
import { BlogPreviewSection } from "@/components/BlogPreviewSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  LOCATION_OPTIONS,
  type PropertyCategoryType,
  type SearchCriteria,
} from "@/data/siteContent";

export function LandingPageClient() {
  const [activeCriteria, setActiveCriteria] = useState<SearchCriteria | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategoryType>("All");
  const [contactLocation, setContactLocation] = useState<string>("Vrindavan");
  const [contactInterest, setContactInterest] =
    useState<string>("Residential Plots");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactFormTab, setContactFormTab] = useState<"general" | "sell">(
    "general"
  );

  function handleApplySearch(criteria: SearchCriteria) {
    setActiveCriteria(criteria);
    setSelectedCategory(criteria.propertyType);

    const locationLabel =
      LOCATION_OPTIONS.find((l) => l.value === criteria.location)?.label ??
      "Vrindavan";
    const resolvedLocation =
      locationLabel === "All Braj Locations"
        ? "Flexible Across Braj Region"
        : locationLabel;
    const resolvedCategory =
      criteria.propertyType !== "All"
        ? criteria.propertyType
        : "Residential Plots";

    setContactLocation(resolvedLocation);
    setContactInterest(resolvedCategory);

    if (criteria.intent === "Sell") {
      setContactFormTab("sell");
    } else if (criteria.intent === "Consultation") {
      setContactFormTab("general");
      setContactMessage(
        `Requesting property consultation for ${resolvedCategory} in ${resolvedLocation}.`
      );
    } else {
      setContactFormTab("general");
    }
  }

  function handleSelectCategory(category: PropertyCategoryType) {
    setSelectedCategory(category);
    setActiveCriteria(null);
  }

  function handleResetFilters() {
    setActiveCriteria(null);
    setSelectedCategory("All");
  }

  function handleRequestConsultation(prefill: {
    location: string;
    interest: string;
    message: string;
  }) {
    setContactLocation(prefill.location);
    setContactInterest(prefill.interest);
    setContactMessage(prefill.message);
    setContactFormTab("general");
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection onApplySearch={handleApplySearch} />
        <TrustIndicators />
        <FeaturedProperties
          activeCriteria={activeCriteria}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          onResetFilters={handleResetFilters}
          onRequestConsultation={handleRequestConsultation}
        />
        <PropertyCategories />
        <FounderSection showAboutLink />
        <BrajLocationsSection />
        <WhyChooseUs />
        <HowItWorks />
        <ClientRelationshipsSection />
        <BlogPreviewSection />
        <ContactSection
          defaultLocation={contactLocation}
          interest={contactInterest}
          message={contactMessage}
          activeFormTab={contactFormTab}
          onFormTabChange={setContactFormTab}
        />
      </main>
      <Footer />
    </>
  );
}
