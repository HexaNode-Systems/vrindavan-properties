# Google Search Console & Analytics Setup Guide — Vrindavan Properties

Canonical Production Domain: **https://vrindavanproperties.co**

This guide explains how to verify ownership of `vrindavanproperties.co`, submit the generated XML sitemap, request indexing, and monitor search performance and Google Analytics 4 after deployment to Vercel.

---

## Pre-Deployment Checklist

Before verifying in Google Search Console, ensure:

1. `https://vrindavanproperties.co` is live on Vercel and `www.vrindavanproperties.co` permanently redirects (`308` / `301`) to `https://vrindavanproperties.co`.
2. Both endpoints return `200 OK`:
   - `https://vrindavanproperties.co/robots.txt`
   - `https://vrindavanproperties.co/sitemap.xml`
3. `public/images/owner.jpg` and `public/logo.jpeg` are present in the deployed repository.

---

## 1. Domain Property Verification (Recommended)

1. Sign in to [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property** (top-left property selector).
3. Choose the **Domain** property type (left card).
4. Enter `vrindavanproperties.co` (without `https://` or `www`).
5. Click **Continue**. Google will display a TXT verification record starting with `google-site-verification=...`.

---

## 2. DNS TXT Verification Instructions

1. Open your domain registrar or DNS provider (Cloudflare, GoDaddy, Namecheap, Vercel DNS, etc.) for `vrindavanproperties.co`.
2. Add a new **TXT** record:
   - **Type:** `TXT`
   - **Name / Host:** `@` (or leave blank if required by your DNS provider for the root domain)
   - **Value:** Paste the exact `google-site-verification=...` string copied from Search Console.
   - **TTL:** Auto / `3600` (or lowest available).
3. Save the DNS record and wait 5–30 minutes for DNS propagation.
4. Return to Google Search Console and click **Verify**.

### Optional HTML Meta Verification via Environment Variable

This codebase also supports Google's HTML meta tag verification via an environment variable so you never commit hardcoded tokens:

1. In Vercel Project Settings -> **Environment Variables**, add:
   - **Key:** `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
   - **Value:** `<your-google-verification-token>` (only the token value, or as instructed by Search Console)
2. Redeploy the application so `<meta name="google-site-verification" ... />` renders in `<head>`.

---

## 3. Sitemap Submission

Once verified in Google Search Console:

1. Open the **vrindavanproperties.co** property.
2. In the left sidebar, click **Sitemaps**.
3. Under **Add a new sitemap**, enter:
   ```
   sitemap.xml
   ```
   (so the full submitted URL is `https://vrindavanproperties.co/sitemap.xml`).
4. Click **Submit**.
5. Confirm the status updates to **Success** and review the discovered URL count (25 canonical URLs across core pages, 10 location/category landing pages, and 10 blog articles).

---

## 4. URL Inspection

To verify how Googlebot sees any specific page:

1. Use the top search bar (**Inspect any URL in "vrindavanproperties.co"**).
2. Test priority URLs one by one:
   - `https://vrindavanproperties.co/`
   - `https://vrindavanproperties.co/properties`
   - `https://vrindavanproperties.co/properties-in-vrindavan`
   - `https://vrindavanproperties.co/properties-in-mathura`
   - `https://vrindavanproperties.co/blog`
   - `https://vrindavanproperties.co/contact`
3. Click **Test Live URL** to confirm:
   - Page is available to Google (`200 OK`)
   - Indexing is allowed (`index, follow`)
   - User-declared canonical matches Google-selected canonical (`https://vrindavanproperties.co/...`)
   - Mobile usability and structured data (`Organization`, `RealEstateAgent`, `WebSite`, `BreadcrumbList`, `Article`, `FAQPage`) parse without errors.

---

## 5. Request Indexing

1. Inside **URL Inspection** for key newly published or updated pages (homepage, `/properties-in-vrindavan`, `/blog`, and priority blog guides), click **Request Indexing**.
2. Note: Google Search Console enforces daily crawl-request quotas and processes indexing asynchronously—do not assume indexing is complete until **URL Inspection** explicitly reports **"URL is on Google"**.

---

## 6. Performance Monitoring & Google Analytics 4 (GA4)

### Google Search Console Monitoring

- **Performance -> Search results:** Monitor impressions, clicks, CTR, and average position for queries across Vrindavan, Mathura, Govardhan, and Barsana.
- **Indexing -> Pages:** Watch for crawl errors, unexpected `404`s, or excluded canonical duplicates.
- **Experience -> Core Web Vitals:** Monitor mobile & desktop LCP, INP, and CLS using real field data as traffic grows.

### Optional Google Analytics 4 Setup

`app/layout.tsx` includes built-in GA4 support using `next/script` without hardcoded IDs:

1. Create a GA4 Web Data Stream for `https://vrindavanproperties.co` in [Google Analytics](https://analytics.google.com/).
2. Copy your Measurement ID (`G-XXXXXXXXXX`).
3. In Vercel Project Settings -> **Environment Variables**, add:
   - **Key:** `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value:** `G-XXXXXXXXXX`
4. Redeploy the site and verify live traffic in GA4 **Realtime** view.
