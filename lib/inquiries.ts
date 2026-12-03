export type InquiryType =
  | "General Property Inquiry"
  | "List / Sell Your Property";

export type GeneralInterestType = "Buy" | "Investment";

export type ContactPreference = "Phone Call" | "WhatsApp" | "Email";

export interface GeneralInquiryPayload {
  inquiryType: "General Property Inquiry";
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
  honeypot?: string;
  formStartedAt?: number;
  clientRequestId: string;
}

export interface SellPropertyPayload {
  inquiryType: "List / Sell Your Property";
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  propertyType: string;
  propertyLocation: string;
  propertyArea: string;
  budgetOrPrice: string;
  message: string;
  contactPreference: ContactPreference;
  privacyConsent: boolean;
  honeypot?: string;
  formStartedAt?: number;
  clientRequestId: string;
}

export type InquiryPayload = GeneralInquiryPayload | SellPropertyPayload;

export interface InquiryApiResponse {
  success: boolean;
  inquiryId?: string;
  inquiryType?: InquiryType;
  sheetSaved?: boolean;
  customerEmailStatus?: string;
  adminEmailStatus?: string;
  duplicate?: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
}

export const GENERAL_INTEREST_OPTIONS: GeneralInterestType[] = [
  "Buy",
  "Investment",
];

export const INQUIRY_PROPERTY_TYPES = [
  "Residential Plots",
  "Flats & Apartments",
  "Independent Houses & Villas",
  "Commercial Properties",
  "Investment Properties",
] as const;

export const INQUIRY_LOCATION_OPTIONS = [
  "Vrindavan",
  "Mathura",
  "Govardhan",
  "Barsana",
  "Flexible Across Braj Region",
] as const;

export const CONTACT_PREFERENCE_OPTIONS: ContactPreference[] = [
  "Phone Call",
  "WhatsApp",
  "Email",
];

export function sanitizeText(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateInquiryPayload(data: {
  inquiryType: unknown;
  fullName: unknown;
  phoneNumber: unknown;
  emailAddress: unknown;
  interestType?: unknown;
  propertyType?: unknown;
  propertyLocation?: unknown;
  propertyArea?: unknown;
  budgetOrPrice?: unknown;
  message?: unknown;
  contactPreference?: unknown;
  privacyConsent?: unknown;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  const fullName = sanitizeText(data.fullName, 120);
  const phoneNumber = sanitizeText(data.phoneNumber, 30);
  const emailAddress = sanitizeText(data.emailAddress, 160);
  const propertyLocation = sanitizeText(data.propertyLocation, 160);
  const inquiryType =
    data.inquiryType === "List / Sell Your Property"
      ? "List / Sell Your Property"
      : "General Property Inquiry";

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!phoneNumber || !isValidPhone(phoneNumber)) {
    errors.phoneNumber =
      "Please enter a valid phone number (7 to 15 digits).";
  }

  if (!emailAddress || !isValidEmail(emailAddress)) {
    errors.emailAddress = "Please enter a valid email address.";
  }

  if (
    inquiryType === "General Property Inquiry" &&
    data.interestType !== undefined &&
    data.interestType !== "Buy" &&
    data.interestType !== "Investment"
  ) {
    errors.interestType = "Please select Buy or Investment.";
  }

  if (
    inquiryType === "List / Sell Your Property" &&
    propertyLocation.length < 2
  ) {
    errors.propertyLocation =
      "Please enter the property location (e.g., Chaitanya Vihar, Vrindavan).";
  }

  if (data.privacyConsent !== true) {
    errors.privacyConsent =
      "Please confirm consent so we can respond to your inquiry.";
  }

  return errors;
}

export function createClientRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
