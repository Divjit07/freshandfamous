// What the store sells, as a shopper browses it: grouped by what each product
// is for, one entry per thing you can put in a bag. The header menu, the
// homepage grid and the shop page all read from this list, so they never
// disagree. Copy is the client's own.

import { PRODUCT_PATHS } from "@/lib/catalog";

export type ShopCategory = "fragrance" | "air-body" | "car";

export const SHOP_CATEGORIES: { id: ShopCategory; name: string; line: string }[] = [
  { id: "fragrance", name: "Fragrance", line: "Extrait de parfum, poured in Toronto. For Him and For Her." },
  { id: "air-body", name: "Air & Body", line: "Magnesium-infused mists for the room and the skin." },
  { id: "car", name: "Car", line: "Long-lasting hangs that ride shotgun." },
];

export type ShopEntry = {
  key: string;
  category: ShopCategory;
  productId: string;
  name: string;
  tagline: string;
  /** Shown under the name — size or range. */
  detail: string;
  href: string;
  /** Candidate photos, first match wins. */
  images: string[];
  imageAlt: string;
  /** CSS object-position for the photo in a 4:5 card. */
  imagePosition?: string;
  /** "add" puts a fixed variant straight in the bag; "choose" goes to the page to pick one. */
  action: { type: "add"; variant: string; variantSlug: string; unit: string } | { type: "choose"; label: string };
  badge?: string;
};

export const SHOP_ENTRIES: ShopEntry[] = [
  {
    key: "6es-for-him",
    category: "fragrance",
    productId: "6es",
    name: "6ES™ For Him",
    tagline: "A symphony of elegance.",
    detail: "Extrait de parfum · 50 ml",
    href: `${PRODUCT_PATHS["6es"]}?variant=for-him`,
    images: ["celebrity/famous-hero-bg", "products/6es-for-him"],
    imageAlt: "6ES For Him, the gold bottle, in a beam of light",
    imagePosition: "74% 50%",
    action: { type: "add", variant: "For Him", variantSlug: "For Him", unit: "50ml · 1.7 fl oz" },
  },
  {
    key: "6es-for-her",
    category: "fragrance",
    productId: "6es",
    name: "6ES™ For Her",
    tagline: "A symphony of grace.",
    detail: "Extrait de parfum · 50 ml",
    href: `${PRODUCT_PATHS["6es"]}?variant=for-her`,
    images: ["products/6es-for-her"],
    imageAlt: "6ES For Her, the frosted bottle",
    action: { type: "add", variant: "For Her", variantSlug: "For Her", unit: "50ml · 1.7 fl oz" },
  },
  {
    key: "mag420",
    category: "air-body",
    productId: "mag420",
    name: "MAG420™ Air Freshener",
    tagline: "Wellness, bottled.",
    detail: "Magnesium vitamin · 7 scents",
    href: PRODUCT_PATHS.mag420,
    images: ["products/mag420-ocean-fresh", "products/mag420"],
    imageAlt: "MAG420 Magnesium Vitamin Air Freshener",
    action: { type: "choose", label: "Choose a scent" },
  },
  {
    key: "air-body-mist",
    category: "air-body",
    productId: "retail-can",
    name: "Mr Fresh Air & Body Mist",
    tagline: "Eight moods, everyday.",
    detail: "4 fl oz · 8 scents",
    href: PRODUCT_PATHS["retail-can"],
    images: ["mr-fresh/retail-divine-sensation-pack", "mr-fresh/retail-lineup-8"],
    imageAlt: "Mr Fresh Air & Body Mist in Divine Sensation",
    action: { type: "choose", label: "Choose a scent" },
  },
  {
    key: "car-hang",
    category: "car",
    productId: "car-hang",
    name: "Mr Fresh Car Air Freshener",
    tagline: "Keep it fresh.™",
    detail: "Black Ice · single hang",
    href: PRODUCT_PATHS["car-hang"],
    images: ["mr-fresh/black-ice-hang", "products/car-hang"],
    imageAlt: "Mr Fresh Black Ice car air freshener",
    action: { type: "add", variant: "Black Ice", variantSlug: "black-ice", unit: "Single hang" },
  },
  {
    key: "caribbean",
    category: "car",
    productId: "caribbean",
    name: "Caribbean Island Collection",
    tagline: "Represent yuh islands.",
    detail: "Limited edition · 12 islands",
    href: PRODUCT_PATHS.caribbean,
    images: ["mr-fresh/caribbean/jamaica", "products/caribbean-pack"],
    imageAlt: "Jamaica island car air freshener, gold-edged",
    action: { type: "choose", label: "Choose an island" },
    badge: "Limited",
  },
];
