import type { MetadataRoute } from "next";
import { findAsset } from "@/lib/assets";
import { PRODUCT_PATHS } from "@/lib/catalog";
import { productPages } from "@/lib/product-pages";
import { SITE_URL, absoluteUrl } from "@/lib/site";

type Freq = "daily" | "weekly" | "monthly" | "yearly";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const img = (...paths: string[]) =>
    paths.map((p) => findAsset(p)).filter((x): x is string => Boolean(x)).map(absoluteUrl);
  const page = (path: string, priority: number, changeFrequency: Freq, images: string[] = []) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images.length ? { images } : {}),
  });

  return [
    page("/", 1, "daily", img("hero/marble-stage", "products/6es")),
    page(PRODUCT_PATHS["6es"], 0.95, "daily", img("products/6es-for-her", "products/6es-for-him", "products/6es-unboxing")),
    page("/shop", 0.9, "daily", img("products/shop-duo")),
    ...productPages.map((p) =>
      page(`/shop/${p.slug}`, 0.8, "weekly", img(...p.variants.slice(0, 4).map((v) => v.images[0]))),
    ),
    page("/famous", 0.6, "monthly"),
    page("/the-416", 0.6, "monthly", img("the-416/cartons")),
    page("/contact", 0.4, "yearly"),
    page("/policies/shipping", 0.3, "yearly"),
    page("/policies/returns", 0.3, "yearly"),
    page("/policies/privacy", 0.2, "yearly"),
    page("/policies/terms", 0.2, "yearly"),
  ];
}
