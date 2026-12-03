"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS_CONTACT, buildWhatsAppUrl } from "@/data/siteContent";
import {
  CONTACT_PREFERENCE_OPTIONS,
  INQUIRY_PROPERTY_TYPES,
  createClientRequestId,
  validateInquiryPayload,
  type ContactPreference,
  type InquiryApiResponse,
} from "@/lib/inquiries";

interface SellPropertyFormProps {
  defaultLocation?: string;
  defaultPropertyType?: string;
}

const DUPLICATE_COOLDOWN_MS = 60_000;

export function SellPropertyForm({
  defaultLocation = "",
  defaultPropertyType = "Residential Plots",
}: SellPropertyFormProps) {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [propertyType, setPropertyType] = useState(defaultPropertyType);
  const [propertyLocation, setPropertyLocation] = useState(defaultLocation);
  const [propertyArea, setPropertyArea] = useState("");
  const [budgetOrPrice, setBudgetOrPrice] = useState("");
  const [message, setMessage] = useState("");
  const [contactPreference, setContactPreference] =
    useState<ContactPreference>("Phone Call");
  const [privacyConsent, setPrivacyConsent] = useState(false);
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

  function clearFieldError(field: string) {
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
      "Vrindavan Properties — List / Sell Property Inquiry",
      `Owner Name: ${fullName.trim() || "Not provided"}`,
      `Phone: ${phoneNumber.trim() || "Not provided"}`,
      `Email: ${emailAddress.trim() || "Not provided"}`,
      `Property Type: ${propertyType}`,
      `Property Location: ${propertyLocation.trim() || "Not provided"}`,
      ...(propertyArea.trim() ? [`Area / Size: ${propertyArea.trim()}`] : []),
      ...(budgetOrPrice.trim()
        ? [`Expected Price: ${budgetOrPrice.trim()}`]
        : []),
      `Contact Preference: ${contactPreference}`,
      ...(message.trim() ? [`Property Details: ${message.trim()}`] : []),
    ].join("\n");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validateInquiryPayload({
      inquiryType: "List / Sell Your Property",
      fullName,
      phoneNumber,
      emailAddress,
      propertyType,
      propertyLocation,
      propertyArea,
      budgetOrPrice,
      message,
      contactPreference,
      privacyConsent,
    });

    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const fingerprint = [
      "sell",
      phoneNumber.replace(/\D/g, ""),
      emailAddress.trim().toLowerCase(),
      propertyType,
      propertyLocation.trim().toLowerCase(),
      propertyArea.trim().toLowerCase(),
      budgetOrPrice.trim().toLowerCase(),
    ].join("|");

    if (
      lastSubmissionRef.current &&
      lastSubmissionRef.current.fingerprint === fingerprint &&
      Date.now() - lastSubmissionRef.current.timestamp < DUPLICATE_COOLDOWN_MS
    ) {
      setSubmitError(
        "This exact property listing inquiry was already submitted moments ago. Please wait a minute or update your details before resubmitting."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "List / Sell Your Property",
          fullName: fullName.trim(),
          phoneNumber: phoneNumber.trim(),
          emailAddress: emailAddress.trim(),
          propertyType,
          propertyLocation: propertyLocation.trim(),
          propertyArea: propertyArea.trim(),
          budgetOrPrice: budgetOrPrice.trim(),
          message: message.trim(),
          contactPreference,
          privacyConsent,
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
            "We could not submit your listing details right now. Please try again or reach us directly on WhatsApp."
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
        "Network error while submitting your property listing. Please check your connection or send details via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleNewListing() {
    setFullName("");
    setPhoneNumber("");
    setEmailAddress("");
    setPropertyLocation(defaultLocation);
    setPropertyArea("");
    setBudgetOrPrice("");
    setMessage("");
    setPrivacyConsent(false);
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
        className="rounded-md border border-gold/55 bg-surface p-6 sm:p-8"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          Selling Inquiry Saved
        </p>
        <h4 className="mt-2 font-display text-2xl font-semibold text-navy">
          Thank You — Your Property Listing Request Has Been Recorded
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
            <dd>{result.inquiryType || "List / Sell Your Property"}</dd>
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
            Share Photos on WhatsApp
          </a>
          <a
            href={BUSINESS_CONTACT.phoneHref}
            className="inline-flex items-center justify-center rounded-sm border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold"
          >
            Call {BUSINESS_CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={handleNewListing}
            className="inline-flex items-center justify-center rounded-sm px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:text-navy"
          >
            Submit Another Property
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="sell-company-website">Website</label>
        <input
          id="sell-company-website"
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
            htmlFor="sell-full-name"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="sell-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            aria-invalid={Boolean(errors.fullName)}
            placeholder="Property owner or representative name"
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
            htmlFor="sell-phone"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="sell-phone"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              clearFieldError("phoneNumber");
            }}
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
            htmlFor="sell-email"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="sell-email"
            name="emailAddress"
            type="email"
            required
            autoComplete="email"
            value={emailAddress}
            onChange={(e) => {
              setEmailAddress(e.target.value);
              clearFieldError("emailAddress");
            }}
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
          <label
            htmlFor="sell-property-type"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Property Type
          </label>
          <select
            id="sell-property-type"
            name="propertyType"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-3.5 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          >
            {INQUIRY_PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="sell-location"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Property Location <span className="text-gold">*</span>
          </label>
          <input
            id="sell-location"
            name="propertyLocation"
            type="text"
            required
            value={propertyLocation}
            onChange={(e) => {
              setPropertyLocation(e.target.value);
              clearFieldError("propertyLocation");
            }}
            aria-invalid={Boolean(errors.propertyLocation)}
            placeholder="Colony / Road / Town (e.g. Chaitanya Vihar, Vrindavan)"
            className={`mt-1.5 w-full rounded-sm border px-4 py-2.5 text-sm text-foreground transition-colors focus:outline-none ${
              errors.propertyLocation
                ? "border-red-600 bg-red-50/40"
                : "border-navy/15 bg-surface focus:border-gold focus:bg-white"
            }`}
          />
          {errors.propertyLocation && (
            <p className="mt-1.5 text-xs text-red-700">
              {errors.propertyLocation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sell-area"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Property Size / Area
          </label>
          <input
            id="sell-area"
            name="propertyArea"
            type="text"
            value={propertyArea}
            onChange={(e) => setPropertyArea(e.target.value)}
            placeholder="e.g., 200 sq. yd. / 1250 sq. ft."
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="sell-price"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Expected Selling Price
          </label>
          <input
            id="sell-price"
            name="budgetOrPrice"
            type="text"
            value={budgetOrPrice}
            onChange={(e) => setBudgetOrPrice(e.target.value)}
            placeholder="e.g., 65 Lakhs / Open to discuss"
            className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="sell-details"
          className="block text-xs font-semibold tracking-wider text-navy uppercase"
        >
          Additional Property Details
        </label>
        <textarea
          id="sell-details"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mention road width, facing, registry/mutation status, floor details, or possession readiness..."
          className="mt-1.5 w-full rounded-sm border border-navy/15 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-gold focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sell-contact-pref"
            className="block text-xs font-semibold tracking-wider text-navy uppercase"
          >
            Preferred Contact Method
          </label>
          <select
            id="sell-contact-pref"
            name="contactPreference"
            value={contactPreference}
            onChange={(e) =>
              setContactPreference(e.target.value as ContactPreference)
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
              id="sell-consent"
              name="privacyConsent"
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => {
                setPrivacyConsent(e.target.checked);
                clearFieldError("privacyConsent");
              }}
              aria-invalid={Boolean(errors.privacyConsent)}
              className="mt-1 h-4 w-4 rounded-xs border-navy/30 accent-navy"
            />
            <label
              htmlFor="sell-consent"
              className="text-xs leading-relaxed text-muted"
            >
              I confirm I am authorized to share these property details and
              consent to Vrindavan Properties contacting me.{" "}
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
          <p className="font-semibold">
            Unable to complete listing submission
          </p>
          <p className="mt-1">{submitError}</p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(buildWhatsappFallbackText())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              Send Property Details on WhatsApp &rarr;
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
          Saved directly for seller review by {BUSINESS_CONTACT.founder.name}.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          {submitting
            ? "Submitting Listing..."
            : "Submit Property for Selling"}
        </button>
      </div>
    </form>
  );
}
