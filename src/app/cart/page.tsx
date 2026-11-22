import type { Metadata } from "next";
import { Grain } from "@/components/site/grain";
import { CartView } from "@/components/cart/cart-view";
import { findAsset } from "@/lib/assets";
import {
  caribbeanIslands,
  lines,
  mistScents,
  retailMistScents,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your Fresh & Famous cart.",
  robots: { index: false },
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Photographs for every product + variant a cart line can hold, keyed
 * `productId:variant` with a `productId` fallback. Resolved on the server
 * (findAsset reads /public) and handed to the client cart.
 */
function cartThumbs(): Record<string, string | null> {
  const t: Record<string, string | null> = {
    "6es": findAsset("products/6es"),
    "6es:For Her": findAsset("products/6es-for-her"),
    "6es:For Him": findAsset("products/6es-for-him"),
    mist: findAsset("products/mist"),
    mag420: findAsset("products/mag420"),
    "car-hang": findAsset("products/car-hang"),
    caribbean: findAsset("products/caribbean-pack"),
    "retail-can": findAsset("mr-fresh/retail-lineup-8"),
  };
  for (const s of mistScents) {
    t[`mist:${s.name}`] =
      findAsset(`products/mist-${s.slug}-pack`) ?? findAsset(`products/mist-${s.slug}`);
  }
  const mag = lines.find((l) => l.id === "mag420");
  for (const v of mag?.variants ?? []) {
    t[`mag420:${v}`] = findAsset(`products/mag420-${slugify(v)}`);
  }
  for (const i of caribbeanIslands) {
    t[`caribbean:${i.name}`] = findAsset(`mr-fresh/caribbean/${i.slug}`);
  }
  for (const s of retailMistScents) {
    t[`retail-can:${s.name}`] =
      findAsset(`mr-fresh/retail-${s.slug}-pack`) ?? findAsset(`mr-fresh/retail-${s.slug}`);
  }
  return t;
}

export default function CartPage() {
  return (
    <div className="relative overflow-hidden bg-foreground text-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_50%_20%,rgba(212,164,58,0.07),transparent_70%)]"
      />
      <Grain />
      <div className="relative">
        <CartView thumbs={cartThumbs()} />
      </div>
    </div>
  );
}
