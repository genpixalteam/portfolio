function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Resolves the canonical site URL in priority order:
 * 1. NEXT_PUBLIC_SITE_URL (custom domain override when configured)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (automatic Vercel production .vercel.app URL)
 * 3. VERCEL_URL (Vercel deployment URL fallback)
 * 4. http://localhost:3000 (local development)
 */
export const SITE_URL =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "") ||
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "") ||
  normalizeUrl(process.env.VERCEL_URL ?? "") ||
  "http://localhost:3000";

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
