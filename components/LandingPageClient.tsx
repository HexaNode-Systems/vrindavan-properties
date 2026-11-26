"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustIndicators } from "@/components/TrustIndicators";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { PropertyCategories } from "@/components/PropertyCategories";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorks } from "@/components/HowItWorks";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type {
  DemoListing,
  PropertyCategoryType,
  SearchCriteria,
} from "@/data/siteContent";

export function LandingPageClient() {
  const [activeCriteria, setActiveCriteria] = useState<SearchCriteria | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategoryType>("All");
  const [contactInterest, setContactInterest] = useState<string>(
    "General Consultation"
  );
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

  function handleEnquireListing(listing: DemoListing) {
    setContactInterest(listing.category);
    setContactMessage(
      (prev) =>
        prev ||
        `I would like verified property options and consultation details regarding ${listing.category}.`
    );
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
          onEnquireListing={handleEnquireListing}
        />
        <PropertyCategories onSelectCategory={handleSelectCategory} />
        <AboutSection />
        <WhyChooseUs />
        <HowItWorks />
        <TestimonialsSection />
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
