"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";
import { trackAddToCart } from "@/lib/analytics";
import { SALE } from "@/lib/sale";
import type { ShopEntry } from "@/lib/shop-entries";
import { usePricing } from "@/components/sale/sale-provider";
import { PriceTag } from "@/components/sale/price-tag";
import { cn } from "@/lib/utils";

export type CardEntry = Omit<ShopEntry, "images"> & { image: string | null };

/**
 * One product, one decision. Photo and name lead to the product page; the
 * button either puts the fixed variant in the bag or takes you to choose one.
 */
export function ProductCard({
  entry,
  priority = false,
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw",
  wide = false,
}: {
  entry: CardEntry;
  priority?: boolean;
  sizes?: string;
  /** Landscape photo for the two lead products. */
  wide?: boolean;
}) {
  const { add } = useCart();
  const pricing = usePricing(entry.productId);
  const price = pricing?.price ?? 0;
  const onSale = Boolean(pricing?.onSale);

  function addToBag() {
    if (entry.action.type !== "add") return;
    add({
      id: `${entry.productId}:${entry.action.variantSlug}`,
      productId: entry.productId,
      name: entry.productId === "6es" ? "6ES™ Extrait de Parfum" : entry.name,
      variant: entry.action.variant,
      unit: entry.action.unit,
      price,
      href: entry.href,
      image: entry.image ?? undefined,
    });
    trackAddToCart({
      item_id: entry.productId,
      item_name: entry.name,
      item_variant: entry.action.variant,
      price,
    });
  }

  return (
    <article className="group relative flex h-full flex-col">
      <Link href={entry.href} className={cn("relative block overflow-hidden bg-ink-2", wide ? "aspect-[4/3]" : "aspect-[4/5]")} tabIndex={-1} aria-hidden="true">
        {entry.image && (
          <Image
            src={entry.image}
            alt=""
            fill
            priority={priority}
            sizes={sizes}
            style={entry.imagePosition ? { objectPosition: entry.imagePosition } : undefined}
            className="object-cover transition-transform duration-[900ms] ease-[var(--ease-quiet)] group-hover:scale-[1.045]"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {onSale && (
            <span className="bg-accent px-2.5 py-1.5 font-body text-[0.6875rem] font-semibold text-foreground">
              {SALE.name} · Save {formatPrice((pricing!.was ?? price) - price)}
            </span>
          )}
          {entry.badge && (
            <span className="border border-accent/60 bg-foreground/75 px-2.5 py-1.5 font-body text-[0.6875rem] font-medium text-accent">
              {entry.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 pt-4">
        <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.05] font-normal">
          <Link href={entry.href} className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] hover:text-accent focus-visible:text-accent">
            {entry.name}
          </Link>
        </h3>
        <p className="font-body text-sm font-normal text-background/70">
          <span className="text-background/85">{entry.tagline}</span> {entry.detail}
        </p>

        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
          <PriceTag productId={entry.productId} />
          {entry.action.type === "add" ? (
            <button
              type="button"
              onClick={addToBag}
              aria-label={`Add ${entry.name} to bag`}
              className={cn(
                "inline-flex min-h-11 items-center justify-center px-4 font-body text-micro font-semibold transition-colors duration-300",
                onSale
                  ? "bg-accent text-foreground hover:bg-gold-deep"
                  : "border border-accent text-accent hover:bg-accent hover:text-foreground",
              )}
            >
              Add to bag
            </button>
          ) : (
            <Link
              href={entry.href}
              aria-label={`${entry.action.label} for ${entry.name}`}
              className="inline-flex min-h-11 items-center gap-2 border-b border-accent/50 font-body text-micro font-medium text-accent transition-colors hover:border-accent"
            >
              {entry.action.label}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
