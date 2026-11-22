// Canonical site facts — one place for URLs and the business identity that
// metadata, structured data, the sitemap and the Merchant Center feed share.

export const SITE_URL = "https://freshandfamous.com";

export const BUSINESS = {
  legalName: "Fresh & Famous Inc.",
  name: "Fresh & Famous",
  email: "concierge@freshandfamous.com",
  logo: `${SITE_URL}/logo.png`,
  address: {
    streetAddress: "2 Bloor Street East, Suite 3500",
    addressLocality: "Toronto",
    addressRegion: "ON",
    postalCode: "M4W 1A8",
    addressCountry: "CA",
  },
  /** Ship-to countries — must match Stripe's shipping_address_collection. */
  shipsTo: ["CA", "US"] as const,
  /** From the returns policy: unopened product, 30 days, full refund. */
  returnDays: 30,
} as const;

/** Absolute URL for a site path; drops the asset cache-buster query. */
export function absoluteUrl(path: string): string {
  const clean = path.split("?")[0];
  return clean.startsWith("http") ? clean : `${SITE_URL}${clean.startsWith("/") ? "" : "/"}${clean}`;
}

/** JSON for a <script type="application/ld+json">, with `<` escaped (XSS-safe). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
