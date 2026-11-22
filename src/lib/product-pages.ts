// Product detail pages for every line beyond 6ES (which has its own /6es page).
// Copy is the client's own, gathered from the shop and catalog — no new claims.
// Image paths are public-relative without extension; the page resolves them.

import {
  PRODUCT_PATHS,
  caribbeanIslands,
  lines,
  mistScents,
} from "@/lib/catalog";

export type ProductVariant = {
  name: string;
  slug: string;
  note?: string;
  /** Candidate images, first match wins. */
  images: string[];
};

export type ProductPage = {
  slug: string;
  /** Sellable id in the catalog — what the cart and checkout use. */
  productId: string;
  brand: string;
  /** <title> — the site template appends "| Fresh & Famous". */
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  tagline: string;
  intro: string[];
  unit: string;
  variantLabel: "Scent" | "Island";
  variants: ProductVariant[];
  /** How variant photography sits in the frame. */
  fit: "cover" | "contain";
  frame: "white" | "ink";
  gallery: { image: string; alt: string }[];
  details: [string, string][];
  /** Google product taxonomy path (Merchant Center). */
  googleCategory: string;
  /** Free-form category for Merchant Center reporting. */
  productType: string;
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const mag = lines.find((l) => l.id === "mag420")!;

export const productPages: ProductPage[] = [
  {
    slug: PRODUCT_PATHS.mag420.replace("/shop/", ""),
    productId: "mag420",
    brand: "Fresh & Famous",
    seoTitle: "MAG420™ Magnesium Vitamin Air Freshener, 7 Scents",
    metaDescription:
      "MAG420™ Magnesium Vitamin Air Freshener: a clean, magnesium-infused formula in seven scents, from Tropical Islands to Ocean Fresh. $9.99 CAD.",
    eyebrow: "MAG420™ · Magnesium Vitamin",
    h1: "MAG420™ Magnesium Vitamin Air Freshener",
    tagline: "Wellness, bottled.",
    intro: [
      "A clean, magnesium-infused formula in seven signature scents designed to refresh your space.",
    ],
    unit: "Magnesium Vitamin",
    variantLabel: "Scent",
    variants: mag.variants.map((name) => ({
      name,
      slug: slugify(name),
      images: [`products/mag420-${slugify(name)}`],
    })),
    fit: "cover",
    frame: "ink",
    gallery: [],
    details: [
      ["Formula", "Magnesium-infused"],
      ["Scents", "Seven"],
      ["Price", "$9.99 CAD each"],
    ],
    googleCategory: "Home & Garden > Decor > Home Fragrances > Air Fresheners",
    productType: "Home Fragrance > Air Freshener > MAG420",
  },
  {
    slug: PRODUCT_PATHS["car-hang"].replace("/shop/", ""),
    productId: "car-hang",
    brand: "Mr Fresh",
    seoTitle: "Mr Fresh Black Ice Car Air Freshener",
    metaDescription:
      "The Mr Fresh hanging car air freshener in Black Ice: cool, clean and long-lasting, with the Mr Fresh mark. On Walmart shelves across the US. $4.99 CAD.",
    eyebrow: "Mr Fresh · Car air freshener",
    h1: "Mr Fresh Car Air Freshener",
    tagline: "Keep it fresh.™",
    intro: [
      "The cartoon that rides shotgun — long-lasting scent on a hang, with the Mr Fresh mark front and centre.",
      "Black Ice is cool, clean and made for the night drive. Now hanging on Walmart shelves across the US.",
    ],
    unit: "Single hang",
    variantLabel: "Scent",
    variants: [
      {
        name: "Black Ice",
        slug: "black-ice",
        note: "cool, clean, night-drive",
        images: ["mr-fresh/black-ice-hang", "products/car-hang"],
      },
    ],
    fit: "cover",
    frame: "ink",
    gallery: [
      { image: "mr-fresh/black-ice-cabin", alt: "Mr Fresh Black Ice hanging in a car cabin" },
      { image: "mr-fresh/black-ice-cabin-dusk", alt: "Mr Fresh Black Ice at golden hour" },
    ],
    details: [
      ["Scent", "Black Ice"],
      ["Format", "Single hang"],
      ["Also at", "Walmart, United States"],
    ],
    googleCategory:
      "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Maintenance, Care & Decor > Vehicle Decor > Vehicle Air Fresheners",
    productType: "Car Air Freshener > Mr Fresh",
  },
  {
    slug: PRODUCT_PATHS.caribbean.replace("/shop/", ""),
    productId: "caribbean",
    brand: "Fresh & Famous",
    seoTitle: "Caribbean Island Car Air Fresheners, Limited Edition",
    metaDescription:
      "Limited-edition, gold-edged island car air fresheners for Jamaica, Trinidad & Tobago, Barbados, Haiti, the Bahamas, Guyana and more. $4.99 CAD.",
    eyebrow: "Limited · Caribbean Collection",
    h1: "Caribbean Island Collection",
    tagline: "Represent yuh islands.",
    intro: [
      "Limited island shapes in gold-edged hangs — Jamaica first, then the archipelago. Caribbean made. 100% vibes.",
    ],
    unit: "Limited edition",
    variantLabel: "Island",
    variants: caribbeanIslands.map((i) => ({
      name: i.name,
      slug: i.slug,
      images: [`mr-fresh/caribbean/${i.slug}`],
    })),
    fit: "cover",
    frame: "ink",
    gallery: [
      { image: "mr-fresh/caribbean/lineup-v2", alt: "The Caribbean island hanging fresheners lined up" },
    ],
    details: [
      ["Edition", "Limited"],
      ["Islands", "Twelve"],
      ["Made", "Caribbean made"],
    ],
    googleCategory:
      "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Maintenance, Care & Decor > Vehicle Decor > Vehicle Air Fresheners",
    productType: "Car Air Freshener > Caribbean Collection",
  },
  {
    slug: PRODUCT_PATHS["retail-can"].replace("/shop/", ""),
    productId: "retail-can",
    brand: "Mr Fresh",
    seoTitle: "Mr Fresh Magnesium Air & Body Mist, 8 Scents",
    metaDescription:
      "Mr Fresh magnesium-infused Air & Body Mist in eight scents, from Ocean Fresh to Baby Powder. 4 fl oz, stocked at Walmart across the US. $9.99 CAD.",
    eyebrow: "Mr Fresh · Air & Body Mist",
    h1: "Mr Fresh Air & Body Mist",
    tagline: "Eight moods, everyday.",
    intro: [
      "Our best-seller — a magnesium-infused Air & Body Mist in eight scents, 4 fl oz, now stocked at Walmart across the United States.",
      "A lighter register — dressed each morning, carried all day.",
    ],
    unit: "4 fl oz · 8 scents",
    variantLabel: "Scent",
    variants: mistScents.map((s) => ({
      name: s.name,
      slug: s.slug,
      note: s.note,
      images: [
        `mr-fresh/retail-${s.slug}-pack`,
        `mr-fresh/retail-${s.slug}`,
        `mr-fresh/retail-${s.slug}-life`,
        `products/mist-${s.slug}-pack`,
      ],
    })),
    fit: "cover",
    frame: "ink",
    gallery: [
      { image: "mr-fresh/retail-lineup-8", alt: "Mr Fresh Air & Body Mist, all eight scents" },
      { image: "mr-fresh/retail-shelf-mix", alt: "Mr Fresh mist on a Walmart shelf" },
    ],
    details: [
      ["Size", "4 fl oz"],
      ["Formula", "Magnesium-infused"],
      ["Scents", "Eight"],
      ["Also at", "Walmart, United States"],
    ],
    googleCategory: "Health & Beauty > Personal Care > Cosmetics > Perfume & Cologne",
    productType: "Air & Body Mist > Mr Fresh",
  },
];

export function productPageBySlug(slug: string): ProductPage | undefined {
  return productPages.find((p) => p.slug === slug);
}

export function productPageFor(productId: string): ProductPage | undefined {
  return productPages.find((p) => p.productId === productId);
}
