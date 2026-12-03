"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS_CONTACT, buildWhatsAppUrl } from "@/data/siteContent";
import {
  CONTACT_PREFERENCE_OPTIONS,
  GENERAL_INTEREST_OPTIONS,
  INQUIRY_LOCATION_OPTIONS,
  INQUIRY_PROPERTY_TYPES,
  createClientRequestId,
  validateInquiryPayload,
  type ContactPreference,
  type GeneralInterestType,
  type InquiryApiResponse,
} from "@/lib/inquiries";

export interface GeneralFormState {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  interestType: GeneralInterestType;
  propertyType: string;
  propertyLocation: string;
  budgetOrPrice: string;
  message: string;
  contactPreference: ContactPreference;
  privacyConsent: boolean;
}

interface GeneralInquiryFormProps {
  values: GeneralFormState;
  onChange: (patch: Partial<GeneralFormState>) => void;
  onResetForm: () => void;
}

const DUPLICATE_COOLDOWN_MS = 60_000;

export function GeneralInquiryForm({
  values,
  onChange,
  onResetForm,
}: GeneralInquiryFormProps) {
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<InquiryApiResponse | null>(null);

  const formStartedAtRef = useRef<number>(0);
  const lastSubmissionRef = useRef<{
    fingerprint: string;
    timestamp: number;
  } | null>(null);
  const requestIdRef = useRef<string>("");

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    requestIdRef.current = createClientRequestId();
  }, []);

  function updateField<K extends keyof GeneralFormState>(
    field: K,
    value: GeneralFormState[K]
  ) {
    onChange({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    setSubmitError(null);
  }

  function buildWhatsappFallbackText(): string {
    return [
      "Vrindavan Properties — General Property Inquiry",
      `Name: ${values.fullName.trim() || "Not provided"}`,
      `Phone: ${values.phoneNumber.trim() || "Not provided"}`,
      `Email: ${values.emailAddress.trim() || "Not provided"}`,
      `Interested In: ${values.interestType}`,
      `Property Type: ${values.propertyType}`,
      `Preferred Location: ${values.propertyLocation}`,
      ...(values.budgetOrPrice.trim()
        ? [`Budget: ${values.budgetOrPrice.trim()}`]
        : []),
      `Contact Preference: ${values.contactPreference}`,
      ...(values.message.trim() ? [`Message: ${values.message.trim()}`] : []),
    ].join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validateInquiryPayload({
      inquiryType: "General Property Inquiry",
      fullName: values.fullName,
      phoneNumber: values.phoneNumber,
      emailAddress: values.emailAddress,
      interestType: values.interestType,
      propertyType: values.propertyType,
      propertyLocation: values.propertyLocation,
      budgetOrPrice: values.budgetOrPrice,
      message: values.message,
      contactPreference: values.contactPreference,
      privacyConsent: values.privacyConsent,
    });

    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const fingerprint = [
      "general",
      values.phoneNumber.replace(/\D/g, ""),
      values.emailAddress.trim().toLowerCase(),
      values.interestType,
      values.propertyType,
      values.propertyLocation,
      values.message.trim().toLowerCase(),
    ].join("|");

    if (
      lastSubmissionRef.current &&
      lastSubmissionRef.current.fingerprint === fingerprint &&
      Date.now() - lastSubmissionRef.current.timestamp < DUPLICATE_COOLDOWN_MS
    ) {
      setSubmitError(
        "This exact inquiry was already submitted moments ago. Please wait a minute or update your details before submitting again."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "General Property Inquiry",
          fullName: values.fullName.trim(),
          phoneNumber: values.phoneNumber.trim(),
          emailAddress: values.emailAddress.trim(),
          interestType: values.interestType,
          propertyType: values.propertyType,
          propertyLocation: values.propertyLocation,
          budgetOrPrice: values.budgetOrPrice.trim(),
          message: values.message.trim(),
          contactPreference: values.contactPreference,
          privacyConsent: values.privacyConsent,
          honeypot,
          formStartedAt: formStartedAtRef.current,
          clientRequestId: requestIdRef.current || createClientRequestId(),
        }),
      });

      const data = (await response.json()) as InquiryApiResponse;

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.message ||
            "We could not submit your inquiry right now. Please try again or reach us directly on WhatsApp."
        );
        return;
      }

      lastSubmissionRef.current = {
        fingerprint,
        timestamp: Date.now(),
      };
      requestIdRef.current = createClientRequestId();
      setResult(data);
    } catch {
      setSubmitError(
        "Network error while submitting your inquiry. Please check your connection or send your inquiry via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleNewInquiry() {
    onResetForm();
    setErrors({});
    setSubmitError(null);
    setResult(null);
    formStartedAtRef.current = Date.now();
    requestIdRef.current = createClientRequestId();
  }

  if (result?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-fade-up rounded-md border border-gold/55 bg-surface p-6 sm:p-8"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          Inquiry Saved
        </p>
        <h4 className="mt-2 font-display text-2xl font-semibold text-navy">
          Thank You — Your General Property Inquiry Has Been Recorded
        </h4>
        <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
          {result.message}
        </p>

        <dl className="mt-5 space-y-2 rounded-sm border border-navy/10 bg-white p-4 text-sm">
          {result.inquiryId && (
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="font-semibold text-navy">Inquiry Reference:</dt>
              <dd className="font-mono font-semibold text-navy">
                {result.inquiryId}
              </dd>
            </div>
          )}
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-navy">Inquiry Type:</dt>
            <dd>{result.inquiryType || "General Property Inquiry"}</dd>
          </div>
          {result.customerEmailStatus && (
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="font-semibold text-navy">Confirmation Email:</dt>
              <dd className="text-muted">{result.customerEmailStatus}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(buildWhatsappFallbackText())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy-dark"
          >
            Chat on WhatsApp
          </a>
          <a
            href={BUSINESS_CONTACT.phoneHref}
            className="inline-flex items-center justify-center rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold"
          >
            Call {BUSINESS_CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={handleNewInquiry}
            className="inline-flex items-center justify-center rounded-sm px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:text-navy"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="animate-fade-up space-y-5"
    >
      {/* Honeypot field for spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="general-company-website">Website</label>
        <input
          id="general-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="general-full-name"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="general-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            placeholder="Enter your full name"
            className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
              errors.fullName
                ? "border-red-600 bg-red-50/40"
                : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="general-phone"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="general-phone"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            value={values.phoneNumber}
            onChange={(e) => updateField("phoneNumber", e.target.value)}
            aria-invalid={Boolean(errors.phoneNumber)}
            placeholder="+91 98XXXXXXXX"
            className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
              errors.phoneNumber
                ? "border-red-600 bg-red-50/40"
                : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
            }`}
          />
          {errors.phoneNumber && (
            <p className="mt-1.5 text-xs text-red-700">{errors.phoneNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="general-email"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="general-email"
            name="emailAddress"
            type="email"
            required
            autoComplete="email"
            value={values.emailAddress}
            onChange={(e) => updateField("emailAddress", e.target.value)}
            aria-invalid={Boolean(errors.emailAddress)}
            placeholder="you@example.com"
            className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
              errors.emailAddress
                ? "border-red-600 bg-red-50/40"
                : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
            }`}
          />
          {errors.emailAddress && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.emailAddress}
            </p>
          )}
        </div>

        <div>
          <span className="block text-xs font-semibold tracking-wider text-navy uppercase">
            Interested In
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-2.5">
            {GENERAL_INTEREST_OPTIONS.map((opt) => {
              const active = values.interestType === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("interestType", opt)}
                  className={`rounded-sm border px-3 py-2.5 text-xs font-semibold tracking-wide transition-colors ${
                    active
                      ? "border-navy bg-navy text-white shadow-xs"
                      : "border-navy/15 bg-surface text-foreground hover:border-gold"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {errors.interestType && (
            <p className="mt-1.5 text-xs text-red-700">{errors.interestType}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="general-property-type"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Property Type
          </label>
          <select
            id="general-property-type"
            name="propertyType"
            value={values.propertyType}
            onChange={(e) => updateField("propertyType", e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          >
            {INQUIRY_PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="general-location"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Preferred Location
          </label>
          <select
            id="general-location"
            name="propertyLocation"
            value={values.propertyLocation}
            onChange={(e) => updateField("propertyLocation", e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          >
            {INQUIRY_LOCATION_OPTIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="general-budget"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Budget
          </label>
          <input
            id="general-budget"
            name="budgetOrPrice"
            type="text"
            value={values.budgetOrPrice}
            onChange={(e) => updateField("budgetOrPrice", e.target.value)}
            placeholder="e.g., 40L – 75L / Flexible"
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="general-message"
          className="block text-xs font-semibold tracking-wider text-navy uppercase"
        >
          Message
        </label>
        <textarea
          id="general-message"
          name="message"
          rows={3}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Share preferred area pockets, size requirements, or preferred visit dates..."
          className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="general-contact-pref"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Preferred Contact Method
          </label>
          <select
            id="general-contact-pref"
            name="contactPreference"
            value={values.contactPreference}
            onChange={(e) =>
              updateField(
                "contactPreference",
                e.target.value as ContactPreference
              )
            }
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          >
            {CONTACT_PREFERENCE_OPTIONS.map((pref) => (
              <option key={pref} value={pref}>
                {pref}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-start pt-1 sm:pt-6">
          <div className="flex items-start gap-2.5">
            <input
              id="general-consent"
              name="privacyConsent"
              type="checkbox"
              checked={values.privacyConsent}
              onChange={(e) => updateField("privacyConsent", e.target.checked)}
              aria-invalid={Boolean(errors.privacyConsent)}
              className="mt-1 h-4 w-4 rounded-xs border-navy/30 accent-navy"
            />
            <label
              htmlFor="general-consent"
              className="text-xs leading-relaxed text-muted"
            >
              I consent to Vrindavan Properties contacting me regarding this
              inquiry via my selected contact method.{" "}
              <span className="text-gold">*</span>
            </label>
          </div>
        </div>
      </div>
      {errors.privacyConsent && (
        <p className="text-xs text-red-700">{errors.privacyConsent}</p>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800"
        >
          <p className="font-semibold">Unable to complete inquiry submission</p>
          <p className="mt-1">{submitError}</p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(buildWhatsappFallbackText())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              Send Directly on WhatsApp &rarr;
            </a>
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              Call {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Saved securely with instant email confirmation.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          {submitting ? "Submitting Inquiry..." : "Submit Property Inquiry"}
        </button>
      </div>
    </form>
  );
}
