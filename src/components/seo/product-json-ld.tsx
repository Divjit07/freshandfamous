"use client";

import { SALE } from "@/lib/sale";
import { BUSINESS, absoluteUrl } from "@/lib/site";
import { usePricing } from "@/components/sale/sale-provider";
import { JsonLd } from "./json-ld";

/**
 * Product + Offer, priced from the live sale clock. The static HTML carries the
 * price at build time; Google renders the page and reads the current one, so a
 * sale price never outlives the sale in search results.
 */
export function ProductJsonLd({
  productId,
  name,
  description,
  path,
  images,
  brand,
  category,
  variants,
}: {
  productId: string;
  name: string;
  description: string;
  path: string;
  images: string[];
  brand: string;
  category?: string;
  variants?: string[];
}) {
  const pricing = usePricing(productId);
  if (!pricing) return null;
  const url = absoluteUrl(path);

  const shippingDetails = BUSINESS.shipsTo.map((country) => ({
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "CAD" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: country },
  }));

  const offer = {
    "@type": "Offer",
    url,
    priceCurrency: "CAD",
    price: pricing.price.toFixed(2),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@type": "Organization", name: BUSINESS.name },
    shippingDetails,
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "CA",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: BUSINESS.returnDays,
    },
    ...(pricing.onSale && pricing.was !== undefined
      ? {
          priceValidUntil: SALE.lastDay,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceType: "https://schema.org/StrikethroughPrice",
            price: pricing.was.toFixed(2),
            priceCurrency: "CAD",
          },
        }
      : {}),
  };

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description,
    sku: productId,
    url,
    image: images.map(absoluteUrl),
    brand: { "@type": "Brand", name: brand },
    ...(category ? { category } : {}),
    ...(variants && variants.length > 1
      ? { additionalProperty: { "@type": "PropertyValue", name: "Available in", value: variants.join(", ") } }
      : {}),
    offers: offer,
  };

  return <JsonLd data={data} />;
}
