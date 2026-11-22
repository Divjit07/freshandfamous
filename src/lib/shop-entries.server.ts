import "server-only";
import { findAsset } from "@/lib/assets";
import { SHOP_ENTRIES, type ShopCategory } from "@/lib/shop-entries";
import type { CardEntry } from "@/components/product/product-card";

/** Shop entries with their photo resolved from /public (server only). */
export function resolvedEntries(category?: ShopCategory): CardEntry[] {
  return SHOP_ENTRIES.filter((e) => !category || e.category === category).map(({ images, ...rest }) => {
    let image: string | null = null;
    for (const c of images) {
      image = findAsset(c);
      if (image) break;
    }
    return { ...rest, image };
  });
}
