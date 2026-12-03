# Google Sheets & Apps Script Email Setup Guide — Vrindavan Properties

This project uses **Google Sheets** as the sole inquiry database and **Google Apps Script (`MailApp.sendEmail`)** for automatic customer confirmation emails and admin notification emails (`Vrindavanproperties.co@gmail.com`). No third-party email APIs (Resend, SendGrid, Mailgun, etc.) are used.

The Apps Script Web App executes under your authorized Google account (`Execute as: Me`), meaning emails are sent directly via Google Apps Script's built-in Mail service.

---

## Step 1: Create the Google Spreadsheet

1. Sign in to Google Drive using the Google account that owns/manages **Vrindavan Properties** (`Vrindavanproperties.co@gmail.com` recommended).
2. Create a new Google Spreadsheet named:
   ```
   Vrindavan Properties – Customer Inquiries
   ```
3. Copy the **Spreadsheet ID** from the browser URL:
   `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`

---

## Step 2: Open Apps Script

1. Inside the spreadsheet, open **Extensions -> Apps Script**.
2. Rename the Apps Script project to `Vrindavan Properties Inquiry Backend`.

---

## Step 3: Add `google-apps-script/Code.gs`

1. Delete any starter code in `Code.gs`.
2. Copy the entire contents of `google-apps-script/Code.gs` from this repository and paste it into `Code.gs` in the Apps Script editor.
3. Click **Save** (`Ctrl + S`).

---

## Step 4: Configure the Spreadsheet ID

1. In the left sidebar of Apps Script, click **Project Settings** (gear icon).
2. Scroll to **Script Properties** and click **Add script property**:
   - **Property:** `SPREADSHEET_ID`
   - **Value:** Paste the Spreadsheet ID copied in Step 1.

---

## Step 5: Configure the Shared Secret & Admin Email in Script Properties

1. Generate a long random secret token (at least 32 characters, e.g. from a password manager or `openssl rand -hex 24`).
2. Under **Script Properties**, add:
   - **Property:** `SHARED_SECRET`
   - **Value:** Your generated secret string
3. Add the admin email property:
   - **Property:** `ADMIN_EMAIL`
   - **Value:** `Vrindavanproperties.co@gmail.com`
4. Click **Save script properties**.

---

## Step 6: Run the Authorization / Setup Function

1. Return to the **Editor** view (`Code.gs`).
2. In the top toolbar dropdown, select the function:
   ```
   setupVrindavanInquiries
   ```
3. Click **Run**.

---

## Step 7: Authorize Google Sheets & Email Permissions

1. When prompted with **Authorization required**, click **Review permissions**.
2. Choose the Google account (`Vrindavanproperties.co@gmail.com`).
3. If Google shows *"This app isn't verified"*, click **Advanced -> Go to Vrindavan Properties Inquiry Backend (unsafe)** (because it is your own private script).
4. Grant permission for Google Sheets and Mail (`MailApp`).
5. Verify in **Execution log** that it logs: `Setup complete. Sheet ready: Customer Inquiries` and confirm the 16 column headers were created in your spreadsheet.

---

## Step 8: Deploy as a Web App

1. Click **Deploy -> New deployment** (top right).
2. Next to *Select type*, click the gear icon and choose **Web app**.
3. Enter description: `v1 - Vrindavan Properties Inquiry Endpoint`.

---

## Step 9: Select Execute As: Me

1. Set **Execute as:** `Me (<your-google-account>)`.
   - This ensures `SpreadsheetApp` writes to your sheet and `MailApp.sendEmail()` sends from your authorized Google account.

---

## Step 10: Configure Access Appropriately

1. Set **Who has access:** `Anyone`.
   - Note: Next.js calls this endpoint server-to-server from `POST /api/inquiries` (not from the browser) and authenticates every request using `SHARED_SECRET`. Setting `Anyone` allows Vercel's serverless function to reach the Web App without interactive Google OAuth redirects, while `SHARED_SECRET` blocks unauthorized payloads.

---

## Step 11: Copy the Deployed Web App URL

1. Click **Deploy**.
2. Copy the **Web app URL** (ends with `/exec`, e.g. `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Step 12: Add Environment Variables to Vercel

1. Open your Vercel project -> **Settings -> Environment Variables**.
2. Add these **server-only** variables (do **NOT** prefix with `NEXT_PUBLIC_`):
   - `GOOGLE_APPS_SCRIPT_URL` = `<Your Web App /exec URL>`
   - `GOOGLE_APPS_SCRIPT_SECRET` = `<Exact same value as SHARED_SECRET>`
3. Apply them to **Production**, **Preview**, and **Development** (or add to local `.env.local` for local testing; never commit `.env.local`).

---

## Step 13: Redeploy Vercel

1. Go to **Deployments** in Vercel and trigger a fresh **Redeploy** so the updated environment variables take effect.

---

## Step 14: Test Both Inquiry Forms End-to-End

1. Open `https://vrindavanproperties.co/contact` (or the homepage `#contact` section).
2. **Test Form A (General Property Inquiry):**
   - Submit a test inquiry using a real email inbox you control.
   - Verify:
     - Confirmation reference (`VP-YYYYMMDD-XXXX`) appears on the website.
     - New row appears in **Customer Inquiries** with `Inquiry Type = General Property Inquiry`.
     - Customer confirmation email arrives with Subject `We Have Received Your Property Inquiry | Vrindavan Properties`.
     - Admin email arrives at `Vrindavanproperties.co@gmail.com` with Subject `New Property Inquiry Received – ...`.
     - Columns `Customer Email Status` and `Admin Email Status` show `Sent`.
3. **Test Form B (List / Sell Your Property):**
   - Submit a test property listing inquiry.
   - Verify:
     - A separate new row appends (previous row is preserved).
     - `Inquiry Type = List / Sell Your Property`.
     - Area, expected price, and location appear accurately in Google Sheets and both emails.

> **Important Note on MailApp Quotas:** Standard Gmail / Google Workspace Apps Script accounts have daily `MailApp` recipient limits (typically 100/day for consumer `@gmail.com` accounts). `Code.gs` checks `MailApp.getRemainingDailyQuota()` before sending and records actual email statuses in the sheet without discarding saved inquiry rows if email fails.
