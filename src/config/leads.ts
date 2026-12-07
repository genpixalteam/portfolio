/**
 * Centralized configuration for lead submission to Google Sheets
 * via a Google Apps Script Web App endpoint.
 */
export const GOOGLE_SCRIPT_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL?.trim() ?? "";

export function isGoogleScriptConfigured(): boolean {
  if (!GOOGLE_SCRIPT_URL) return false;
  try {
    const parsed = new URL(GOOGLE_SCRIPT_URL);
    return parsed.protocol === "https:" && parsed.hostname.endsWith("google.com");
  } catch {
    return false;
  }
}
