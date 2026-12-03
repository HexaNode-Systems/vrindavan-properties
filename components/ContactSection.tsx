"use client";

import { useState } from "react";
import { GeneralInquiryForm } from "@/components/GeneralInquiryForm";
import { SellPropertyForm } from "@/components/SellPropertyForm";
import { BUSINESS_CONTACT } from "@/data/siteContent";

interface ContactSectionProps {
  interest?: string;
  message?: string;
  defaultLocation?: string;
  defaultIntent?: "Buy" | "Sell" | "Consultation";
  activeFormTab?: "general" | "sell";
  onFormTabChange?: (tab: "general" | "sell") => void;
  showBothForms?: boolean;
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

export function ContactSection({
  interest = "Residential Plots",
  message = "",
  defaultLocation = "Vrindavan",
  defaultIntent = "Buy",
  activeFormTab,
  onFormTabChange,
  showBothForms = false,
  heading = "Start Your Property Inquiry",
  subheading = "Reach out directly by phone or WhatsApp, visit our Chaitanya Vihar office, or submit either our General Property Inquiry or List / Sell Your Property form below.",
}: ContactSectionProps) {
  const [localTab, setLocalTab] = useState<"general" | "sell">(
    defaultIntent === "Sell" ? "sell" : "general"
  );

  const currentTab = activeFormTab ?? localTab;

  function handleTabSelect(tab: "general" | "sell") {
    if (onFormTabChange) {
      onFormTabChange(tab);
    } else {
      setLocalTab(tab);
    }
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

          {/* Two Separate Inquiry Forms Column */}
          <div className="space-y-8 lg:col-span-8">
            {showBothForms ? (
              <>
                <div
                  id="general-inquiry"
                  className="scroll-mt-24 rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="mb-6 border-b border-navy/10 pb-4">
                    <span className="inline-block rounded-sm bg-surface px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold uppercase">
                      Form A
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-navy">
                      General Property Inquiry
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Looking to buy, rent, or invest in Vrindavan, Mathura,
                      Govardhan, or Barsana? Share your requirements here.
                    </p>
                  </div>
                  <GeneralInquiryForm
                    key={`both-${defaultLocation}-${interest}-${message}`}
                    defaultLocation={defaultLocation}
                    defaultPropertyType={interest}
                    defaultMessage={message}
                  />
                </div>

                <div
                  id="sell-property"
                  className="scroll-mt-24 rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="mb-6 border-b border-navy/10 pb-4">
                    <span className="inline-block rounded-sm bg-surface px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold uppercase">
                      Form B
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-navy">
                      List / Sell Your Property
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Own a residential plot, flat, house, or commercial space
                      you wish to sell? Submit your property details directly.
                    </p>
                  </div>
                  <SellPropertyForm
                    key={`both-sell-${defaultLocation}-${interest}`}
                    defaultLocation={
                      defaultLocation === "Vrindavan" ? "" : defaultLocation
                    }
                    defaultPropertyType={interest}
                  />
                </div>
              </>
            ) : (
              <div className="rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-9">
                <div className="mb-6 border-b border-navy/10 pb-5">
                  <div
                    role="tablist"
                    aria-label="Select Property Inquiry Form"
                    className="grid grid-cols-1 gap-2.5 rounded-sm bg-surface p-1.5 sm:grid-cols-2"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === "general"}
                      onClick={() => handleTabSelect("general")}
                      className={`rounded-sm px-4 py-3 text-left transition-all ${
                        currentTab === "general"
                          ? "bg-navy text-white shadow-xs"
                          : "text-navy hover:bg-white"
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-semibold tracking-wider uppercase ${
                          currentTab === "general"
                            ? "text-gold-light"
                            : "text-gold"
                        }`}
                      >
                        Form A &middot; Buyers &amp; Investors
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-semibold">
                        General Property Inquiry
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === "sell"}
                      onClick={() => handleTabSelect("sell")}
                      className={`rounded-sm px-4 py-3 text-left transition-all ${
                        currentTab === "sell"
                          ? "bg-navy text-white shadow-xs"
                          : "text-navy hover:bg-white"
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-semibold tracking-wider uppercase ${
                          currentTab === "sell" ? "text-gold-light" : "text-gold"
                        }`}
                      >
                        Form B &middot; Property Owners
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-semibold">
                        List / Sell Your Property
                      </span>
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-muted">
                    {currentTab === "general"
                      ? "Submit a buying, renting, or investment consultation request."
                      : "Submit property specifications to list or sell your property with Vrindavan Properties."}
                  </p>
                </div>

                {currentTab === "general" ? (
                  <GeneralInquiryForm
                    key={`tab-${defaultLocation}-${interest}-${message}`}
                    defaultLocation={defaultLocation}
                    defaultPropertyType={interest}
                    defaultMessage={message}
                  />
                ) : (
                  <SellPropertyForm
                    key={`tab-sell-${defaultLocation}-${interest}`}
                    defaultLocation={
                      defaultIntent === "Sell" || defaultLocation !== "Vrindavan"
                        ? defaultLocation
                        : ""
                    }
                    defaultPropertyType={interest}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
