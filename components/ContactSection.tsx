"use client";

import { useState } from "react";
import {
  BUSINESS_CONTACT,
  LOCATION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  buildWhatsAppUrl,
} from "@/data/siteContent";

interface ContactSectionProps {
  interest?: string;
  message?: string;
  defaultLocation?: string;
  defaultIntent?: "Buy" | "Sell" | "Consultation";
  onInterestChange?: (value: string) => void;
  onMessageChange?: (value: string) => void;
  heading?: string;
  subheading?: string;
}

interface FormValues {
  intent: "Buy" | "Sell" | "Consultation";
  location: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const INTENT_MODES: ("Buy" | "Sell" | "Consultation")[] = [
  "Buy",
  "Sell",
  "Consultation",
];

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
  interest,
  message,
  defaultLocation = "Vrindavan",
  defaultIntent = "Buy",
  onInterestChange,
  onMessageChange,
  heading = "Start Your Property Consultation",
  subheading = "Reach out directly by phone or WhatsApp, visit our Chaitanya Vihar office, or prepare a structured buy/sell enquiry brief below.",
}: ContactSectionProps) {
  const [localInterest, setLocalInterest] = useState<string>(
    interest ?? "Residential Plots"
  );
  const [localMessage, setLocalMessage] = useState<string>(message ?? "");
  const [intent, setIntent] = useState<"Buy" | "Sell" | "Consultation">(
    defaultIntent
  );
  const [location, setLocation] = useState<string>(defaultLocation);
  const [identity, setIdentity] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const effectiveInterest = interest ?? localInterest;
  const effectiveMessage = message ?? localMessage;

  const values: FormValues = {
    intent,
    location,
    ...identity,
    interest: effectiveInterest,
    message: effectiveMessage,
  };

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = data.phone.replace(/\D/g, "");
    if (!data.phone.trim()) {
      nextErrors.phone = "Please enter a contact phone number.";
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone =
        "Please enter a valid phone number (7 to 15 digits).";
    }

    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        nextErrors.email = "Please enter a valid email address or leave blank.";
      }
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        "Please share brief property requirements (at least 10 characters).";
    }

    return nextErrors;
  }

  function updateInterest(val: string) {
    if (onInterestChange) onInterestChange(val);
    setLocalInterest(val);
    setValidatedSummary(null);
  }

  function updateMessage(val: string) {
    if (onMessageChange) onMessageChange(val);
    setLocalMessage(val);
    setValidatedSummary(null);
    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
  }

  function handleIdentityChange(
    field: "name" | "phone" | "email",
    val: string
  ) {
    setIdentity((prev) => ({ ...prev, [field]: val }));
    setValidatedSummary(null);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSummary({
        ...values,
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
    }
  }

  function formatEnquiryText(summary: FormValues) {
    return [
      "Vrindavan Properties — Property Enquiry Brief",
      `Enquiry Mode: ${summary.intent}`,
      `Preferred Location: ${summary.location}`,
      `Property Type: ${summary.interest}`,
      `Name: ${summary.name}`,
      `Phone: ${summary.phone}`,
      ...(summary.email ? [`Email: ${summary.email}`] : []),
      `Requirements: ${summary.message}`,
    ].join("\n");
  }

  async function handleCopySummary() {
    if (!validatedSummary) return;
    try {
      await navigator.clipboard.writeText(formatEnquiryText(validatedSummary));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function handleResetForm() {
    setIdentity({ name: "", phone: "", email: "" });
    updateInterest("Residential Plots");
    updateMessage("");
    setIntent(defaultIntent);
    setLocation(defaultLocation);
    setErrors({});
    setValidatedSummary(null);
    setCopied(false);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-navy/10 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Official Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Connect With Us
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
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
                <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                  {BUSINESS_CONTACT.brandName}
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  Founder: {BUSINESS_CONTACT.founder.name}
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
              </dl>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-navy/10 pt-5 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy bg-white px-4 py-2.5 text-xs font-semibold tracking-wide text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Call {BUSINESS_CONTACT.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 text-gold" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          {/* Property Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-navy">
                    Property Enquiry Brief
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Prepare your buy, sell, or consultation brief to send directly
                    on WhatsApp.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Enquiry Mode"
                  className="inline-flex rounded-sm bg-surface p-1"
                >
                  {INTENT_MODES.map((mode) => {
                    const active = intent === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setIntent(mode);
                          setValidatedSummary(null);
                        }}
                        className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                          active
                            ? "bg-navy text-white shadow-xs"
                            : "text-foreground/75 hover:text-navy"
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              {validatedSummary ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-md border border-gold/50 bg-surface p-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold">
                      i
                    </span>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-navy">
                        Enquiry Brief Ready — Send via WhatsApp or Call
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                        Your details passed validation. Because this website uses
                        direct WhatsApp and phone consultation without a
                        background email server, please tap{" "}
                        <strong className="text-navy">Send via WhatsApp</strong>{" "}
                        below so we receive your brief immediately.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-sm border border-navy/10 bg-white p-4 text-sm">
                    <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                      Prepared Enquiry Summary
                    </p>
                    <dl className="mt-3 space-y-1.5 text-foreground/90">
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Mode:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.intent}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Location:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.location}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Category:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.interest}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Name:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.name}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Phone:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.phone}</dd>
                      </div>
                      {validatedSummary.email && (
                        <div>
                          <dt className="inline font-semibold text-navy">
                            Email:{" "}
                          </dt>
                          <dd className="inline">{validatedSummary.email}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="block font-semibold text-navy">
                          Requirements:
                        </dt>
                        <dd className="mt-1 whitespace-pre-wrap text-muted">
                          {validatedSummary.message}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        formatEnquiryText(validatedSummary)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-navy-dark"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-gold" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-navy transition-colors hover:border-gold"
                    >
                      {copied ? "Copied Enquiry Summary" : "Copy Summary"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setValidatedSummary(null)}
                      className="inline-flex items-center justify-center rounded-sm border border-navy/20 bg-white px-4 py-2.5 text-xs font-semibold tracking-wide text-navy transition-colors hover:border-gold"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center rounded-sm px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:text-navy"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Preferred Location
                      </label>
                      <select
                        id="enquiry-location"
                        name="location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                      >
                        {LOCATION_OPTIONS.filter((o) => o.value !== "all").map(
                          (opt) => (
                            <option key={opt.value} value={opt.label}>
                              {opt.label}
                            </option>
                          )
                        )}
                        <option value="Flexible Across Braj Region">
                          Flexible Across Braj Region
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-interest"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Property Category
                      </label>
                      <select
                        id="enquiry-interest"
                        name="interest"
                        value={effectiveInterest}
                        onChange={(e) => updateInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                      >
                        {PROPERTY_TYPE_OPTIONS.filter(
                          (o) => o.value !== "All"
                        ).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                        <option value="General Consultation">
                          General Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Full Name <span className="text-gold">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) =>
                          handleIdentityChange("name", e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "enquiry-name-error" : undefined
                        }
                        placeholder="Enter your full name"
                        className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
                          errors.name
                            ? "border-red-600 bg-red-50/40 focus:border-red-600"
                            : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Phone / WhatsApp Number{" "}
                        <span className="text-gold">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) =>
                          handleIdentityChange("phone", e.target.value)
                        }
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "enquiry-phone-error" : undefined
                        }
                        placeholder="+91 XXXXX XXXXX"
                        className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
                          errors.phone
                            ? "border-red-600 bg-red-50/40 focus:border-red-600"
                            : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold tracking-wider text-navy uppercase"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) =>
                        handleIdentityChange("email", e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "enquiry-email-error" : undefined
                      }
                      placeholder="you@example.com (optional)"
                      className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
                        errors.email
                          ? "border-red-600 bg-red-50/40 focus:border-red-600"
                          : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="enquiry-email-error"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-wider text-navy uppercase"
                    >
                      Requirements &amp; Preferred Visit Timeline{" "}
                      <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => updateMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "enquiry-message-error" : undefined
                      }
                      placeholder={
                        intent === "Sell"
                          ? "Share property location, size, property type (plot/flat/house), and ownership status..."
                          : "Share your preferred area in Vrindavan/Braj, size range, budget comfort, or site-visit dates..."
                      }
                      className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
                        errors.message
                          ? "border-red-600 bg-red-50/40 focus:border-red-600"
                          : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted">
                      Prepares a verified brief you can send directly on
                      WhatsApp—no fake auto-submission.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    >
                      Prepare WhatsApp Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
