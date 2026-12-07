# Google Sheets Lead Submission Setup Guide

This guide walks you through connecting your website's **Contact / Project Inquiry** form to a Google Spreadsheet using **Google Apps Script**—with no backend server, no database, and no paid third-party service.

---

## A. Create Google Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com) and sign in with the Google account where you want to store your leads.
2. Click **Blank spreadsheet** (`+`) to create a new sheet.
3. Click **Untitled spreadsheet** at the top left and rename it to:
   `GenPixel Website Leads` (or any name you prefer).
4. Look at the tab at the bottom of the screen (by default it is named `Sheet1`).
   - Double-click `Sheet1` (or click the small arrow next to it → **Rename**) and rename it to:
     ```text
     Leads
     ```
   - **Important:** The tab name must match `SHEET_NAME` in `google-apps-script/Code.gs` (`"Leads"`). Case matters!
5. In **Row 1** (cells `A1` through `H1`), add the following column headers in order:

   | Cell | Header |
   | --- | --- |
   | `A1` | `Lead ID` |
   | `B1` | `Submission Date & Time` |
   | `C1` | `Full Name` |
   | `D1` | `Work Email` |
   | `E1` | `Company Name` |
   | `F1` | `Service Required` |
   | `G1` | `Project Description` |
   | `H1` | `Lead Source / Page URL` |

   *(Tip: Even if you leave Row 1 blank, the script will automatically create these headers on the first submission, but adding them now lets you format/freeze Row 1 right away.)*

---

## B. Configure Google Apps Script

1. In your open Google Sheet, click **Extensions** in the top menu, then select **Apps Script**.
   - A new browser tab will open with the Google Apps Script editor.
2. In the editor, you will see a file named `Code.gs` containing an empty `myFunction()`. **Select all and delete** that placeholder code.
3. Open `google-apps-script/Code.gs` from this repository, copy its entire contents, and paste it into the `Code.gs` editor in your browser.
4. Click the **Save** icon (floppy disk) or press `Ctrl + S` (`Cmd + S` on Mac).
   - You can also click **Untitled project** at the top and name it `Website Lead Handler`.
5. **Authorize Google Account Permissions** (recommended quick test):
   - In the toolbar above the code, make sure `doGet` is selected in the function dropdown, then click **Run**.
   - A popup saying **Authorization required** will appear. Click **Review permissions**.
   - Choose your Google account.
   - Because this is your own personal script, Google will show a warning: **"Google hasn't verified this app"**.
     - Click **Advanced** (bottom-left of the dialog).
     - Click **Go to Website Lead Handler (unsafe)**.
   - Click **Allow** to grant the script permission to edit your spreadsheet.

---

## C. Deploy as Web App

1. In the Apps Script editor, click the blue **Deploy** button (top right) and choose **New deployment**.
2. Next to **Select type**, click the gear icon (`⚙`) and select **Web app**.
3. Fill in the deployment settings carefully:
   - **Description**: `Initial lead capture endpoint`
   - **Execute as**: **Me** (`your-email@gmail.com`)
     - *Why?* This runs the script under your account so visitors do not need a Google account or edit access to your spreadsheet.
   - **Who has access**: **Anyone**
     - *Why?* Your website visitors are anonymous users on the public internet, so the endpoint must be reachable without logging into Google.
4. Click **Deploy**.
   - *(If prompted for authorization again, repeat the permission steps above.)*
5. On the confirmation screen, find **Web app** → **URL** and click **Copy**.
   - It will look like:
     ```text
     https://script.google.com/macros/s/AKfycbx.../exec
     ```
   - **Verify it works:** Paste that URL into a new browser tab and press Enter. You should see:
     ```json
     {"ok":true,"status":"Lead capture endpoint is active."}
     ```

### Security & Public Endpoint Limitations

Because this is a **frontend-only** website, the Web App URL (`NEXT_PUBLIC_GOOGLE_SCRIPT_URL`) is embedded in the browser bundle and visible in network requests. Keep these limitations in mind:
- **Anyone who inspects your site's network traffic can see the URL** and send POST requests to it.
- **Built-in protections included in this setup:**
  1. Hidden honeypot field (`websiteTrap`) checked on both client and server.
  2. Minimum interaction-time check on the client (rejects instant bot submissions).
  3. Server-side field validation (rejects missing/invalid fields).
  4. Duplicate suppression via `CacheService` (ignores identical email + description or `submissionId` within 60 seconds).
  5. `LockService` serialization so concurrent submissions don't overwrite rows.
  6. Formula-injection sanitization (prefixes values starting with `=`, `+`, `-`, `@`, tab, or CR with `'`).
- **What Apps Script does not provide natively:** Per-IP rate limiting or CAPTCHA verification. If you ever experience heavy automated spam, consider adding Cloudflare Turnstile or Google reCAPTCHA.

---

## D. Configure Website

1. In the root folder of this project (`d:\portfolio`), create a file named `.env.local` (note: `.env*` is already in `.gitignore`, so it will not be committed to Git).
2. Add the following line, pasting your copied Web App URL:
   ```env
   NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
   *(The centralized configuration in `src/config/leads.ts` reads this exact environment variable.)*
3. **Restart / Rebuild the Application:**
   - **Local development:** Stop the dev server (`Ctrl + C`) and start it again:
     ```bash
     npm run dev
     ```
   - **Production / Hosting (Vercel, Netlify, Cloudflare Pages, etc.):** Add `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` in your hosting provider's **Environment Variables** settings and trigger a **new build/deploy** (`NEXT_PUBLIC_*` variables are baked into the client bundle at build time).

---

## E. Testing Checklist

Open `http://localhost:3000/contact` (or your deployed `/contact` page) and verify every case below:

- [ ] **Submit a valid lead:** Fill out Full Name, Work Email, Company Name, Service Required, and Project Description (at least 15 characters), then click **Send Project Inquiry**. Confirm the green success banner appears and the form resets.
- [ ] **Verify lead in Google Sheets:** Open your `GenPixel Website Leads` sheet (`Leads` tab) and confirm a new row appeared with all 8 columns populated.
- [ ] **Verify server-side timestamps & Lead ID:** Confirm `Lead ID` (`LD-...`) and `Submission Date & Time` were generated automatically by Google Apps Script.
- [ ] **Submit multiple leads:** Submit a second lead with different details and confirm it appends as a new row without overwriting the first.
- [ ] **Test empty fields:** Click **Send Project Inquiry** with blank fields. Confirm inline validation errors appear and no row is added to Google Sheets.
- [ ] **Test invalid email:** Enter `not-an-email` in Work Email and submit. Confirm the email validation error appears and no network request is sent.
- [ ] **Test repeated clicks:** Fill out a valid form and rapidly double-click **Send Project Inquiry**. Confirm the button disables immediately (`Sending...`) and only **one** row is added to Google Sheets.
- [ ] **Test network/API failure:** Temporarily turn off your internet (or set an invalid URL in `.env.local` and restart) and submit a valid form. Confirm the red error banner appears gracefully without crashing the page.

---

## F. Troubleshooting

### 1. Changes to `Code.gs` don't take effect
- **Cause:** Updating code in the Apps Script editor does **not** automatically update your live `/exec` URL.
- **Fix:** Click **Deploy → Manage deployments** → click the **Edit (pencil)** icon → change **Version** to **New version** → click **Deploy**.

### 2. Error: `Sheet tab "Leads" was not found`
- **Cause:** Your spreadsheet tab is still named `Sheet1` or has a typo/extra space.
- **Fix:** Rename the bottom tab in Google Sheets to `Leads`, or update `var SHEET_NAME = "...";` in `Code.gs` and create a new deployment version.

### 3. Authorization error or "Access denied"
- **Cause:** The script was deployed with **Who has access** set to `Only myself` or `Anyone with Google account`, or permissions weren't granted.
- **Fix:** In **Deploy → Manage deployments**, verify **Execute as: Me** and **Who has access: Anyone**, then re-deploy.

### 4. Browser shows a CORS error or "Network error"
- **Cause:** Calling Apps Script with `Content-Type: application/json` triggers a CORS `OPTIONS` preflight request, which Google Apps Script does not support.
- **Fix:** `ContactSection.tsx` already sends `Content-Type: text/plain;charset=utf-8` to avoid preflight. If you still see a network error, double-check that your `.env.local` URL ends with `/exec` (not `/dev` and not the spreadsheet URL) and that you restarted `npm run dev` after editing `.env.local`.

### 5. Amber banner says integration is not configured
- **Cause:** `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` is missing, empty, or not an `https://...google.com` URL.
- **Fix:** Verify `.env.local` has `NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec` with no surrounding quotes or spaces, then restart your dev server or rebuild.
