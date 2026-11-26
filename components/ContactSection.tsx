"use client";

import { useState } from "react";
import {
  CONTACT_PLACEHOLDERS,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/siteContent";

interface ContactSectionProps {
  interest: string;
  message: string;
  onInterestChange: (value: string) => void;
  onMessageChange: (value: string) => void;
}

interface IdentityValues {
  name: string;
  phone: string;
  email: string;
}

interface FormValues extends IdentityValues {
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({
  interest,
  message,
  onInterestChange,
  onMessageChange,
}: ContactSectionProps) {
  const [identity, setIdentity] = useState<IdentityValues>({
    name: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const values: FormValues = {
    ...identity,
    interest,
    message,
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        "Please share your property requirements (at least 10 characters).";
    }

    return nextErrors;
  }

  function handleFieldChange(field: keyof FormValues, value: string) {
    if (field === "interest") {
      onInterestChange(value);
      setValidatedSummary(null);
      return;
    }

    if (field === "message") {
      onMessageChange(value);
      setValidatedSummary(null);
    } else {
      setIdentity((prev) => ({ ...prev, [field]: value }));
    }

    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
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

  async function handleCopySummary() {
    if (!validatedSummary) return;
    const text = [
      "Vrindavan Properties — Enquiry Summary",
      `Name: ${validatedSummary.name}`,
      `Phone: ${validatedSummary.phone}`,
      `Email: ${validatedSummary.email}`,
      `Interest: ${validatedSummary.interest}`,
      `Requirements: ${validatedSummary.message}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function handleResetForm() {
    setIdentity({
      name: "",
      phone: "",
      email: "",
    });
    onInterestChange("General Consultation");
    onMessageChange("");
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
          {/* Contact Information Placeholder Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Connect With Us
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
            >
              Start Your Property Consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Share your residential, commercial, plot, or investment goals.
              Whether you are exploring early options or ready to schedule a
              site visit, our advisory team focuses on clear, personalized
              guidance.
            </p>

            <div className="mt-8 rounded-md border border-navy/12 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center justify-between border-b border-navy/10 pb-3">
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Office &amp; Contact Details
                </h3>
                <span className="rounded-sm bg-surface px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-gold uppercase">
                  Placeholders
                </span>
              </div>

              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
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
                    <dd className="mt-1 text-muted">
                      {CONTACT_PLACEHOLDERS.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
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
                      Phone
                    </dt>
                    <dd className="mt-1 text-muted">
                      {CONTACT_PLACEHOLDERS.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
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
                    <dd className="mt-1 text-muted">
                      {CONTACT_PLACEHOLDERS.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-surface text-navy">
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
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </span>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-navy uppercase">
                      Consultation Hours
                    </dt>
                    <dd className="mt-1 text-muted">
                      {CONTACT_PLACEHOLDERS.hours}
                    </dd>
                  </div>
                </div>
              </dl>

              <p className="mt-6 border-t border-navy/10 pt-4 text-xs leading-relaxed text-muted">
                Verified office address, phone line, and official email will
                replace these placeholders prior to live business launch.
              </p>
            </div>
          </div>

          {/* Property Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-navy/12 bg-white p-6 shadow-sm sm:p-9">
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Property Enquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Complete the fields below to validate your property enquiry
                brief.
              </p>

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
                        Enquiry Validated — Backend Not Yet Configured
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                        Your form details passed all validation checks, but no
                        backend email or CRM endpoint is currently configured in
                        this repository, so no message has been transmitted.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-sm border border-navy/10 bg-white p-4 text-sm">
                    <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                      Validated Enquiry Brief
                    </p>
                    <dl className="mt-3 space-y-1.5 text-foreground/90">
                      <div>
                        <dt className="inline font-semibold text-navy">Name: </dt>
                        <dd className="inline">{validatedSummary.name}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">Phone: </dt>
                        <dd className="inline">{validatedSummary.phone}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">Email: </dt>
                        <dd className="inline">{validatedSummary.email}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-navy">
                          Interest:{" "}
                        </dt>
                        <dd className="inline">{validatedSummary.interest}</dd>
                      </div>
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
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-navy-dark"
                    >
                      {copied ? "Copied Enquiry Summary" : "Copy Enquiry Summary"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setValidatedSummary(null)}
                      className="inline-flex items-center justify-center rounded-sm border border-navy/20 bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-navy transition-colors hover:border-gold"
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
                        onChange={(e) => handleFieldChange("name", e.target.value)}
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
                        Phone Number <span className="text-gold">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "enquiry-phone-error" : undefined
                        }
                        placeholder="Enter your phone number"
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

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Email Address <span className="text-gold">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "enquiry-email-error" : undefined
                        }
                        placeholder="you@example.com"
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
                        htmlFor="enquiry-interest"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Property Interest
                      </label>
                      <select
                        id="enquiry-interest"
                        name="interest"
                        value={values.interest}
                        onChange={(e) =>
                          handleFieldChange("interest", e.target.value)
                        }
                        className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground transition-colors focus:border-gold focus:bg-white focus:outline-none"
                      >
                        <option value="General Consultation">
                          General Consultation
                        </option>
                        {PROPERTY_TYPE_OPTIONS.filter(
                          (o) => o.value !== "All"
                        ).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-wider text-navy uppercase"
                    >
                      Message &amp; Requirements{" "}
                      <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "enquiry-message-error" : undefined
                      }
                      placeholder="Share your preferred location, property category, timeline, or visit request..."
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
                      Client-side validation active; backend submission requires
                      API configuration.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                    >
                      Validate Enquiry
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
