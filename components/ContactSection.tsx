"use client";

import { useState } from "react";
import {
  GeneralInquiryForm,
  type GeneralFormState,
} from "@/components/GeneralInquiryForm";
import {
  SellPropertyForm,
  type SellFormState,
} from "@/components/SellPropertyForm";
import { BUSINESS_CONTACT } from "@/data/siteContent";
import {
  INQUIRY_LOCATION_OPTIONS,
  type ContactPreference,
  type GeneralInterestType,
} from "@/lib/inquiries";

interface ContactSectionProps {
  interest?: string;
  message?: string;
  defaultLocation?: string;
  defaultIntent?: "Buy" | "Sell" | "Consultation";
  activeFormTab?: "general" | "sell";
  onFormTabChange?: (tab: "general" | "sell") => void;
  heading?: string;
  subheading?: string;
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

function normalizeGeneralLocation(loc: string): string {
  return INQUIRY_LOCATION_OPTIONS.includes(
    loc as (typeof INQUIRY_LOCATION_OPTIONS)[number]
  )
    ? loc
    : "Vrindavan";
}

export function ContactSection({
  interest = "Residential Plots",
  message = "",
  defaultLocation = "Vrindavan",
  defaultIntent = "Buy",
  activeFormTab,
  onFormTabChange,
  heading = "Start Your Property Inquiry",
  subheading = "Reach out directly by phone or WhatsApp, visit our Chaitanya Vihar office, or switch between the inquiry tabs below.",
}: ContactSectionProps) {
  const [localTab, setLocalTab] = useState<"general" | "sell">(
    defaultIntent === "Sell" ? "sell" : "general"
  );

  // Shared identity & contact fields preserved seamlessly when switching tabs
  const [sharedIdentity, setSharedIdentity] = useState<{
    fullName: string;
    phoneNumber: string;
    emailAddress: string;
    propertyType: string;
    contactPreference: ContactPreference;
    privacyConsent: boolean;
  }>({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    propertyType: interest,
    contactPreference: "Phone Call",
    privacyConsent: false,
  });

  // Tab A specific fields
  const [generalSpecific, setGeneralSpecific] = useState<{
    interestType: GeneralInterestType;
    propertyLocation: string;
    budgetOrPrice: string;
    message: string;
  }>({
    interestType: "Buy",
    propertyLocation: normalizeGeneralLocation(defaultLocation),
    budgetOrPrice: "",
    message,
  });

  // Tab B specific fields
  const [sellSpecific, setSellSpecific] = useState<{
    propertyLocation: string;
    propertyArea: string;
    budgetOrPrice: string;
    message: string;
  }>({
    propertyLocation:
      defaultIntent === "Sell" || defaultLocation !== "Vrindavan"
        ? defaultLocation
        : "",
    propertyArea: "",
    budgetOrPrice: "",
    message: "",
  });

  // Track external prefill updates (e.g. Hero search or FeaturedProperties CTA)
  const [lastPrefillKey, setLastPrefillKey] = useState(
    `${defaultLocation}|${interest}|${message}`
  );
  const currentPrefillKey = `${defaultLocation}|${interest}|${message}`;
  if (currentPrefillKey !== lastPrefillKey) {
    setLastPrefillKey(currentPrefillKey);
    setSharedIdentity((prev) => ({ ...prev, propertyType: interest }));
    setGeneralSpecific((prev) => ({
      ...prev,
      propertyLocation: normalizeGeneralLocation(defaultLocation),
      message: message || prev.message,
    }));
    if (defaultLocation && defaultLocation !== "Vrindavan") {
      setSellSpecific((prev) => ({
        ...prev,
        propertyLocation: prev.propertyLocation || defaultLocation,
      }));
    }
  }

  const currentTab = activeFormTab ?? localTab;

  function handleTabSelect(tab: "general" | "sell") {
    if (onFormTabChange) {
      onFormTabChange(tab);
    } else {
      setLocalTab(tab);
    }
  }

  const generalValues: GeneralFormState = {
    ...sharedIdentity,
    ...generalSpecific,
  };

  const sellValues: SellFormState = {
    ...sharedIdentity,
    ...sellSpecific,
  };

  function handleGeneralChange(patch: Partial<GeneralFormState>) {
    const sharedPatch: Partial<typeof sharedIdentity> = {};
    const specificPatch: Partial<typeof generalSpecific> = {};

    if (patch.fullName !== undefined) sharedPatch.fullName = patch.fullName;
    if (patch.phoneNumber !== undefined)
      sharedPatch.phoneNumber = patch.phoneNumber;
    if (patch.emailAddress !== undefined)
      sharedPatch.emailAddress = patch.emailAddress;
    if (patch.propertyType !== undefined)
      sharedPatch.propertyType = patch.propertyType;
    if (patch.contactPreference !== undefined)
      sharedPatch.contactPreference = patch.contactPreference;
    if (patch.privacyConsent !== undefined)
      sharedPatch.privacyConsent = patch.privacyConsent;

    if (patch.interestType !== undefined)
      specificPatch.interestType = patch.interestType;
    if (patch.propertyLocation !== undefined)
      specificPatch.propertyLocation = patch.propertyLocation;
    if (patch.budgetOrPrice !== undefined)
      specificPatch.budgetOrPrice = patch.budgetOrPrice;
    if (patch.message !== undefined) specificPatch.message = patch.message;

    if (Object.keys(sharedPatch).length > 0) {
      setSharedIdentity((prev) => ({ ...prev, ...sharedPatch }));
    }
    if (Object.keys(specificPatch).length > 0) {
      setGeneralSpecific((prev) => ({ ...prev, ...specificPatch }));
    }
  }

  function handleSellChange(patch: Partial<SellFormState>) {
    const sharedPatch: Partial<typeof sharedIdentity> = {};
    const specificPatch: Partial<typeof sellSpecific> = {};

    if (patch.fullName !== undefined) sharedPatch.fullName = patch.fullName;
    if (patch.phoneNumber !== undefined)
      sharedPatch.phoneNumber = patch.phoneNumber;
    if (patch.emailAddress !== undefined)
      sharedPatch.emailAddress = patch.emailAddress;
    if (patch.propertyType !== undefined)
      sharedPatch.propertyType = patch.propertyType;
    if (patch.contactPreference !== undefined)
      sharedPatch.contactPreference = patch.contactPreference;
    if (patch.privacyConsent !== undefined)
      sharedPatch.privacyConsent = patch.privacyConsent;

    if (patch.propertyLocation !== undefined)
      specificPatch.propertyLocation = patch.propertyLocation;
    if (patch.propertyArea !== undefined)
      specificPatch.propertyArea = patch.propertyArea;
    if (patch.budgetOrPrice !== undefined)
      specificPatch.budgetOrPrice = patch.budgetOrPrice;
    if (patch.message !== undefined) specificPatch.message = patch.message;

    if (Object.keys(sharedPatch).length > 0) {
      setSharedIdentity((prev) => ({ ...prev, ...sharedPatch }));
    }
    if (Object.keys(specificPatch).length > 0) {
      setSellSpecific((prev) => ({ ...prev, ...specificPatch }));
    }
  }

  function resetGeneral() {
    setSharedIdentity((prev) => ({
      ...prev,
      fullName: "",
      phoneNumber: "",
      emailAddress: "",
      privacyConsent: false,
    }));
    setGeneralSpecific((prev) => ({
      ...prev,
      interestType: "Buy",
      budgetOrPrice: "",
      message: "",
    }));
  }

  function resetSell() {
    setSharedIdentity((prev) => ({
      ...prev,
      fullName: "",
      phoneNumber: "",
      emailAddress: "",
      privacyConsent: false,
    }));
    setSellSpecific({
      propertyLocation: defaultIntent === "Sell" ? defaultLocation : "",
      propertyArea: "",
      budgetOrPrice: "",
      message: "",
    });
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-navy/10 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Official Contact Details Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Connect With Us
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {subheading}
            </p>

            <div className="mt-8 rounded-md border border-navy/12 bg-white p-6 shadow-xs sm:p-7">
              <div className="border-b border-navy/10 pb-3.5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                  Official Contact Details
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-navy">
                  {BUSINESS_CONTACT.brandName}
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  Owner: {BUSINESS_CONTACT.founder.name}
                </p>
              </div>

              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
                    <svg
                      className="h-4 w-4 text-gold"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </span>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                      Office Address
                    </dt>
                    <dd className="mt-1 leading-relaxed text-foreground/85">
                      {BUSINESS_CONTACT.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
                    <svg
                      className="h-4 w-4 text-gold"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                      />
                    </svg>
                  </span>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_CONTACT.phoneHref}
                        className="font-semibold text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold"
                      >
                        {BUSINESS_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
                    <svg
                      className="h-4 w-4 text-gold"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </span>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                      Email
                    </dt>
                    <dd className="mt-1 break-all">
                      <a
                        href={`mailto:${BUSINESS_CONTACT.adminEmail}`}
                        className="font-medium text-navy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold"
                      >
                        {BUSINESS_CONTACT.adminEmail}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-navy/10 pt-5 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy bg-white px-4 py-2.5 text-xs font-semibold tracking-wide text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Call Us
                </a>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 text-gold" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Switchable Single-Area Inquiry Card */}
          <div className="lg:col-span-8">
            <div className="rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-9">
              <div className="mb-6 border-b border-navy/10 pb-5">
                <div
                  role="tablist"
                  aria-label="Select Property Inquiry Form"
                  className="grid grid-cols-1 gap-2 rounded-sm bg-surface p-1.5 sm:grid-cols-2"
                >
                  <button
                    id="tab-general-inquiry"
                    type="button"
                    role="tab"
                    aria-selected={currentTab === "general"}
                    aria-controls="panel-general-inquiry"
                    onClick={() => handleTabSelect("general")}
                    className={`rounded-sm px-4 py-3 text-left transition-all duration-200 ${
                      currentTab === "general"
                        ? "bg-navy text-white shadow-sm"
                        : "text-navy hover:bg-white/80"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-semibold tracking-wider uppercase ${
                        currentTab === "general"
                          ? "text-gold-light"
                          : "text-gold"
                      }`}
                    >
                      Tab A &middot; Buyers &amp; Investors
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold">
                      Buy Property / General Inquiry
                    </span>
                  </button>

                  <button
                    id="tab-sell-property"
                    type="button"
                    role="tab"
                    aria-selected={currentTab === "sell"}
                    aria-controls="panel-sell-property"
                    onClick={() => handleTabSelect("sell")}
                    className={`rounded-sm px-4 py-3 text-left transition-all duration-200 ${
                      currentTab === "sell"
                        ? "bg-navy text-white shadow-sm"
                        : "text-navy hover:bg-white/80"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-semibold tracking-wider uppercase ${
                        currentTab === "sell" ? "text-gold-light" : "text-gold"
                      }`}
                    >
                      Tab B &middot; Property Owners
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold">
                      Sell / List Your Property
                    </span>
                  </button>
                </div>

                <p className="mt-3 text-xs text-muted">
                  {currentTab === "general"
                    ? "Looking to buy or invest in Vrindavan, Mathura, Govardhan, or Barsana? Submit your requirements below."
                    : "Own a residential plot, flat, house, or commercial space you wish to sell? Submit your property details below."}
                </p>
              </div>

              {currentTab === "general" ? (
                <div
                  id="panel-general-inquiry"
                  role="tabpanel"
                  aria-labelledby="tab-general-inquiry"
                >
                  <GeneralInquiryForm
                    values={generalValues}
                    onChange={handleGeneralChange}
                    onResetForm={resetGeneral}
                  />
                </div>
              ) : (
                <div
                  id="panel-sell-property"
                  role="tabpanel"
                  aria-labelledby="tab-sell-property"
                >
                  <SellPropertyForm
                    values={sellValues}
                    onChange={handleSellChange}
                    onResetForm={resetSell}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
