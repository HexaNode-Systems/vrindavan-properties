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
import type { PropertyCategoryType, SearchCriteria } from "@/data/siteContent";

export function LandingPageClient() {
  const [activeCriteria, setActiveCriteria] = useState<SearchCriteria | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategoryType>("All");
  const [contactInterest, setContactInterest] =
    useState<string>("Residential Plots");
  const [contactMessage, setContactMessage] = useState<string>("");

  function handleApplySearch(criteria: SearchCriteria) {
    setActiveCriteria(criteria);
    setSelectedCategory(criteria.propertyType);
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
    interest: string;
    message: string;
  }) {
    setContactInterest(prefill.interest);
    setContactMessage(prefill.message);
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
          interest={contactInterest}
          message={contactMessage}
          onInterestChange={setContactInterest}
          onMessageChange={setContactMessage}
        />
      </main>
      <Footer />
    </>
  );
}
