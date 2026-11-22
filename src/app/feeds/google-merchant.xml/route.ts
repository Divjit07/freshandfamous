// Google Merchant Center product feed — https://freshandfamous.com/feeds/google-merchant.xml
//
// Add this URL as a scheduled fetch in Merchant Center to run Shopping and
// Performance Max ads. One item per variant, grouped by product. The sale is
// expressed with sale_price + sale_price_effective_date, so Google applies and
// removes it on schedule regardless of when the site was last deployed.

import { findAsset } from "@/lib/assets";
import { PRODUCT_PATHS, sellableById, sixEsVariants } from "@/lib/catalog";
import { productPages } from "@/lib/product-pages";
import { SALE } from "@/lib/sale";
import { BUSINESS, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

type FeedItem = {
  id: string;
  groupId: string;
  title: string;
  description: string;
  link: string;
  image: string;
  additionalImages: string[];
  price: number;
  salePrice?: number;
  brand: string;
  category: string;
  productType: string;
  variant: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const money = (n: number) => `${n.toFixed(2)} CAD`;

/** ISO 8601 with the Toronto offset, as Merchant Center expects. */
function torontoIso(ms: number) {
  const d = new Date(ms - 5 * 3600_000); // EST — the sale runs entirely in EST
  return `${d.toISOString().slice(0, 16)}-0500`;
}

function firstAsset(candidates: string[]): string | null {
  for (const c of candidates) {
    const f = findAsset(c);
    if (f) return absoluteUrl(f);
  }
  return null;
}

function items(): FeedItem[] {
  const out: FeedItem[] = [];

  // 6ES — For Her / For Him
  const sixEs = sellableById("6es")!;
  for (const [variant, details] of Object.entries(sixEsVariants)) {
    const slug = variant.toLowerCase().replace(/\s+/g, "-");
    const image = firstAsset([`products/6es-${slug}`, "products/6es"]);
    if (!image) continue;
    out.push({
      id: `6es-${slug}`,
      groupId: "6es",
      title: `6ES™ Extrait de Parfum ${variant}, 50 ml`,
      description: `${details.subtitle}. ${details.description}`,
      link: absoluteUrl(PRODUCT_PATHS["6es"]),
      image,
      additionalImages: [firstAsset(["products/6es"]), firstAsset(["products/6es-unboxing"])].filter(
        (x): x is string => Boolean(x),
      ),
      price: sixEs.price,
      salePrice: SALE.prices["6es"],
      brand: BUSINESS.name,
      category: "Health & Beauty > Personal Care > Cosmetics > Perfume & Cologne",
      productType: "Fragrance > Extrait de Parfum > 6ES",
      variant,
    });
  }

  // Every other line, from the product pages
  for (const page of productPages) {
    const sellable = sellableById(page.productId)!;
    const gallery = page.gallery.map((g) => firstAsset([g.image])).filter((x): x is string => Boolean(x));
    for (const v of page.variants) {
      const image = firstAsset(v.images);
      if (!image) continue;
      out.push({
        id: `${page.productId}-${v.slug}`,
        groupId: page.productId,
        title: `${page.h1} – ${v.name}`,
        description: [page.intro.join(" "), v.note ? `${v.name}: ${v.note}.` : ""].filter(Boolean).join(" "),
        link: absoluteUrl(`/shop/${page.slug}`),
        image,
        additionalImages: gallery,
        price: sellable.price,
        salePrice: SALE.prices[page.productId],
        brand: page.brand,
        category: page.googleCategory,
        productType: page.productType,
        variant: v.name,
      });
    }
  }
  return out;
}

export function GET() {
  const saleWindow = `${torontoIso(SALE.startsAt)}/${torontoIso(SALE.endsAt)}`;
  const body = items()
    .map((i) => {
      const shipping = BUSINESS.shipsTo
        .map(
          (c) =>
            `<g:shipping><g:country>${c}</g:country><g:price>0.00 CAD</g:price></g:shipping>`,
        )
        .join("");
      const sale =
        i.salePrice !== undefined && i.salePrice < i.price
          ? `<g:sale_price>${money(i.salePrice)}</g:sale_price><g:sale_price_effective_date>${saleWindow}</g:sale_price_effective_date>`
          : "";
      return `
    <item>
      <g:id>${esc(i.id)}</g:id>
      <g:item_group_id>${esc(i.groupId)}</g:item_group_id>
      <title>${esc(i.title)}</title>
      <description>${esc(i.description)}</description>
      <link>${esc(i.link)}</link>
      <g:image_link>${esc(i.image)}</g:image_link>
      ${i.additionalImages.slice(0, 10).map((u) => `<g:additional_image_link>${esc(u)}</g:additional_image_link>`).join("")}
      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${money(i.price)}</g:price>${sale}
      <g:brand>${esc(i.brand)}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${esc(i.category)}</g:google_product_category>
      <g:product_type>${esc(i.productType)}</g:product_type>
      ${shipping}
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Fresh &amp; Famous</title>
    <link>${absoluteUrl("/")}</link>
    <description>Fresh &amp; Famous product feed</description>${body}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
