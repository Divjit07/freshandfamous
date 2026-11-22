import { BUSINESS, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";

// Structured data helpers — server-safe (no client directive), so pages can
// build JSON-LD on the server. The live-priced Product lives in product-json-ld.

/** Static structured data. Safe in server and client trees. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
    />
  );
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}

/** The business, for the root layout: Organization + WebSite. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        url: SITE_URL,
        logo: BUSINESS.logo,
        email: BUSINESS.email,
        address: { "@type": "PostalAddress", ...BUSINESS.address },
        brand: [
          { "@type": "Brand", name: "6ES" },
          { "@type": "Brand", name: "Mr Fresh" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-CA",
      },
    ],
  };
}
