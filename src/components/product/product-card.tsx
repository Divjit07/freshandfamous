"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  categoryLabel,
}: {
  entry: CardEntry;
  priority?: boolean;
  sizes?: string;
  categoryLabel?: string;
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
    <article className="group relative flex h-full flex-col bg-ink-2">
      <Link href={entry.href} className="relative block aspect-[4/5] overflow-hidden bg-foreground" tabIndex={-1} aria-hidden="true">
        {entry.image && (
          <Image
            src={entry.image}
            alt=""
            fill
            priority={priority}
            quality={90}
            sizes={sizes}
            style={entry.imagePosition ? { objectPosition: entry.imagePosition } : undefined}
            className="object-cover transition-transform duration-[900ms] ease-[var(--ease-quiet)] group-hover:scale-[1.045]"
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2/80 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {onSale && (
            <span className="bg-accent px-2.5 py-1.5 font-body text-[0.6875rem] font-semibold tracking-[0.16em] text-foreground uppercase">
              {SALE.name} · Save {formatPrice((pricing!.was ?? price) - price)}
            </span>
          )}
          {entry.badge && (
            <span className="border border-accent/60 bg-foreground/75 px-2.5 py-1.5 font-body text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
              {entry.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 border-x border-b border-white/10 p-5 md:p-6">
        {categoryLabel && (
          <p className="font-body text-[0.6875rem] font-medium tracking-[0.18em] text-accent uppercase">{categoryLabel}</p>
        )}
        <h3 className="font-display text-[1.65rem] leading-[1.05] font-normal md:text-[1.85rem]">
          <Link href={entry.href} className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] hover:text-accent focus-visible:text-accent">
            {entry.name}
          </Link>
        </h3>
        <p className="font-body text-sm font-light text-background/70">
          <span className="text-background/85 italic">{entry.tagline}</span> {entry.detail}
        </p>

        <div className="relative z-10 mt-auto flex items-end justify-between gap-3 pt-5">
          <PriceTag productId={entry.productId} />
          {entry.action.type === "add" ? (
            <button
              type="button"
              onClick={addToBag}
              aria-label={`Add ${entry.name} to bag`}
              className={cn(
                "inline-flex min-h-11 items-center justify-center px-4 font-body text-micro font-semibold tracking-[0.14em] uppercase transition-colors duration-300",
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
              className="inline-flex min-h-11 items-center gap-2 border-b border-accent/50 font-body text-micro font-medium tracking-[0.14em] text-accent uppercase transition-colors hover:border-accent"
            >
              {entry.action.label}
              <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
