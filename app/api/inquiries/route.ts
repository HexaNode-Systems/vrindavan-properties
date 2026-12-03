import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  sanitizeText,
  validateInquiryPayload,
  type InquiryApiResponse,
} from "@/lib/inquiries";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const MIN_FORM_INTERACTION_MS = 1200;
const REQUEST_DEDUP_WINDOW_MS = 2 * 60 * 1000;

const ipHits = new Map<string, number[]>();
const recentRequestIds = new Map<string, number>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const history = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (history.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, history);
    return true;
  }
  history.push(now);
  ipHits.set(ip, history);
  return false;
}

function pruneRecentRequests(now: number) {
  for (const [key, ts] of recentRequestIds.entries()) {
    if (now - ts > REQUEST_DEDUP_WINDOW_MS) {
      recentRequestIds.delete(key);
    }
  }
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp, now)) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message:
          "Too many inquiry attempts from your connection. Please wait a few minutes or contact us directly via phone or WhatsApp.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message: "Invalid inquiry request format.",
      },
      { status: 400 }
    );
  }

  // Spam protection 1: Honeypot field must remain empty
  if (sanitizeText(body.honeypot, 100).length > 0) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message: "Submission blocked by spam protection.",
      },
      { status: 400 }
    );
  }

  // Spam protection 2: Reject instantaneous automated submissions
  const formStartedAt =
    typeof body.formStartedAt === "number" ? body.formStartedAt : 0;
  if (formStartedAt > 0 && now - formStartedAt < MIN_FORM_INTERACTION_MS) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message:
          "Please take a moment to review your inquiry details before submitting.",
      },
      { status: 400 }
    );
  }

  const inquiryType =
    body.inquiryType === "List / Sell Your Property"
      ? "List / Sell Your Property"
      : "General Property Inquiry";

  const rawInterest = sanitizeText(body.interestType, 40);
  const normalizedInterest =
    inquiryType === "General Property Inquiry"
      ? rawInterest === "Investment"
        ? "Investment"
        : rawInterest === "Buy" || !rawInterest
          ? "Buy"
          : rawInterest
      : "Sell";

  const sanitizedPayload = {
    inquiryType,
    fullName: sanitizeText(body.fullName, 120),
    phoneNumber: sanitizeText(body.phoneNumber, 30),
    emailAddress: sanitizeText(body.emailAddress, 160),
    interestType: normalizedInterest,
    propertyType: sanitizeText(body.propertyType, 80) || "Residential Plots",
    propertyLocation: sanitizeText(body.propertyLocation, 160) || "Vrindavan",
    propertyArea:
      inquiryType === "List / Sell Your Property"
        ? sanitizeText(body.propertyArea, 80)
        : "",
    budgetOrPrice: sanitizeText(body.budgetOrPrice, 80),
    message: sanitizeText(body.message, 2000),
    contactPreference:
      sanitizeText(body.contactPreference, 40) || "Phone Call",
    privacyConsent: body.privacyConsent === true,
    clientRequestId: sanitizeText(body.clientRequestId, 80),
  };

  const fieldErrors = validateInquiryPayload(sanitizedPayload);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  pruneRecentRequests(now);
  if (
    sanitizedPayload.clientRequestId &&
    recentRequestIds.has(sanitizedPayload.clientRequestId)
  ) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        duplicate: true,
        message:
          "This inquiry submission was already received. Please refresh if you want to submit a new inquiry.",
      },
      { status: 409 }
    );
  }

  const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const appsScriptSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();

  if (!appsScriptUrl || !appsScriptSecret) {
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message:
          "Automated inquiry storage is not yet configured on the server (missing GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_SECRET). Please send your inquiry directly on WhatsApp or call +91 9927744794.",
      },
      { status: 503 }
    );
  }

  if (sanitizedPayload.clientRequestId) {
    recentRequestIds.set(sanitizedPayload.clientRequestId, now);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const upstreamResponse = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: appsScriptSecret,
        inquiry: sanitizedPayload,
      }),
      redirect: "follow",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!upstreamResponse.ok) {
      if (sanitizedPayload.clientRequestId) {
        recentRequestIds.delete(sanitizedPayload.clientRequestId);
      }
      return NextResponse.json<InquiryApiResponse>(
        {
          success: false,
          message:
            "Our inquiry recording service returned an unexpected error. Please try again or reach us directly on WhatsApp.",
        },
        { status: 502 }
      );
    }

    let upstreamData: Record<string, unknown>;
    try {
      upstreamData = (await upstreamResponse.json()) as Record<string, unknown>;
    } catch {
      if (sanitizedPayload.clientRequestId) {
        recentRequestIds.delete(sanitizedPayload.clientRequestId);
      }
      return NextResponse.json<InquiryApiResponse>(
        {
          success: false,
          message:
            "Received an unreadable response from the inquiry recording service. Please contact us via WhatsApp or phone.",
        },
        { status: 502 }
      );
    }

    if (upstreamData.success !== true || upstreamData.sheetSaved !== true) {
      if (sanitizedPayload.clientRequestId) {
        recentRequestIds.delete(sanitizedPayload.clientRequestId);
      }
      return NextResponse.json<InquiryApiResponse>(
        {
          success: false,
          message:
            typeof upstreamData.message === "string"
              ? upstreamData.message
              : "Could not confirm that your inquiry was saved. Please reach us directly on WhatsApp or phone.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json<InquiryApiResponse>(
      {
        success: true,
        inquiryId:
          typeof upstreamData.inquiryId === "string"
            ? upstreamData.inquiryId
            : undefined,
        inquiryType,
        sheetSaved: true,
        customerEmailStatus:
          typeof upstreamData.customerEmailStatus === "string"
            ? upstreamData.customerEmailStatus
            : undefined,
        adminEmailStatus:
          typeof upstreamData.adminEmailStatus === "string"
            ? upstreamData.adminEmailStatus
            : undefined,
        duplicate: upstreamData.duplicate === true,
        message:
          typeof upstreamData.message === "string"
            ? upstreamData.message
            : "Your inquiry has been saved. Our team will review your requirements and contact you shortly.",
      },
      { status: 201 }
    );
  } catch {
    clearTimeout(timeout);
    if (sanitizedPayload.clientRequestId) {
      recentRequestIds.delete(sanitizedPayload.clientRequestId);
    }
    return NextResponse.json<InquiryApiResponse>(
      {
        success: false,
        message:
          "Timed out connecting to our inquiry database. Your details were not recorded automatically—please message us on WhatsApp or call +91 9927744794.",
      },
      { status: 504 }
    );
  }
}
