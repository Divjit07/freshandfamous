"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, pricingFor } from "@/lib/catalog";
import { openCart, useCart } from "@/lib/cart";
import { trackAddToCart, trackViewItem } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { PriceTag } from "@/components/sale/price-tag";
import { useSaleLive } from "@/components/sale/sale-provider";

export type ShowcaseProduct = {
  productId: string;
  name: string;
  brand: string;
  h1: string;
  eyebrow: string;
  tagline: string;
  intro: string[];
  unit: string;
  href: string;
  variantLabel: string;
  variants: { name: string; slug: string; note?: string }[];
  fit: "cover" | "contain";
  frame: "white" | "ink";
};

/**
 * Product detail — variant-linked photograph, live price, variant picker and
 * add to cart. Shares the 6ES page's register so every product page belongs to
 * the same house.
 */
export function ProductShowcase({
  product,
  images,
}: {
  product: ShowcaseProduct;
  /** Resolved image URL per variant slug. */
  images: Record<string, string | null>;
}) {
  const [variantSlug, setVariantSlug] = useState(product.variants[0].slug);
  const [added, setAdded] = useState(false);
  const { add, items } = useCart();
  const saleLive = useSaleLive();
  const pricing = pricingFor(product.productId, saleLive);
  const price = pricing?.price ?? 0;
  const variant = product.variants.find((v) => v.slug === variantSlug) ?? product.variants[0];
  const image = images[variant.slug] ?? null;
  const inBag = items.some((i) => i.productId === product.productId);
  const single = product.variants.length === 1;

  useEffect(() => {
    trackViewItem({
      item_id: product.productId,
      item_name: product.name,
      item_brand: product.brand,
      price,
    });
    // Once per product view; price changes don't re-fire it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.productId]);

  function addToCart() {
    add({
      id: `${product.productId}:${variant.slug}`,
      productId: product.productId,
      name: product.name,
      variant: variant.name,
      unit: product.unit,
      price,
      href: product.href,
      image: image ?? undefined,
    });
    trackAddToCart({
      item_id: product.productId,
      item_name: product.name,
      item_brand: product.brand,
      item_variant: variant.name,
      price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      {/* Photograph — follows the selected variant */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "relative aspect-square w-full max-w-[560px] overflow-hidden rounded-[3px]",
            product.frame === "white" ? "bg-white" : "bg-ink-2",
          )}
        >
          {image ? (
            <Image
              key={image}
              src={image}
              alt={`${product.name} — ${variant.name}`}
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 92vw, 560px"
              className={cn(
                "animate-[ff-fade_600ms_var(--ease-quiet)_both]",
                product.fit === "contain" ? "object-contain p-6 md:p-10" : "object-cover",
              )}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-5xl font-light text-background/20">
                {product.brand}
              </span>
            </div>
          )}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[3px] border border-white/12" />
        </div>
        <div className="mt-5 h-px w-[70%] rule-gold" />
      </div>

      {/* Details + buy */}
      <div className="flex min-w-0 flex-col justify-center">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-body text-micro font-light tracking-luxe text-background/50 uppercase">
            <li><Link href="/" className="transition-colors hover:text-accent">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/shop" className="transition-colors hover:text-accent">Shop</Link></li>
            <li aria-hidden="true" className="hidden sm:block">/</li>
            <li aria-current="page" className="hidden text-background/75 sm:block">{product.name}</li>
          </ol>
        </nav>

        <div className="flex items-center gap-4">
          <span className="h-px w-12 rule-gold" />
          <span className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
            {product.eyebrow}
          </span>
        </div>

        <h1 className="mt-6 text-balance font-display text-[clamp(2.4rem,5.4vw,4rem)] leading-[0.98] font-normal tracking-[-0.02em]">
          {product.h1}
        </h1>
        <p className="mt-4 font-display text-2xl leading-tight font-light text-background/85 italic">
          {product.tagline}
        </p>
        <div className="mt-5 flex max-w-[48ch] flex-col gap-3 font-body text-base leading-relaxed font-light text-background/65">
          {product.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <PriceTag productId={product.productId} size="lg" />
          <span className="font-body text-micro font-light tracking-luxe text-background/50 uppercase">
            {product.unit}
          </span>
        </div>

        {single ? (
          <p className="mt-8 font-body text-sm text-background/70">
            <span className="font-medium tracking-luxe text-accent uppercase">{product.variantLabel}</span>
            <span className="mx-3 text-background/30">·</span>
            {variant.name}
            {variant.note && <span className="text-background/50"> — {variant.note}</span>}
          </p>
        ) : (
          <fieldset className="mt-8">
            <legend className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
              Choose your {product.variantLabel.toLowerCase()}
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {product.variants.map((v) => {
                const active = v.slug === variant.slug;
                return (
                  <button
                    key={v.slug}
                    type="button"
                    onClick={() => setVariantSlug(v.slug)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-12 border px-3 py-3 text-left font-body text-micro font-medium tracking-[0.08em] uppercase transition-colors duration-300 ease-[var(--ease-quiet)]",
                      active
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-white/15 text-background/65 hover:border-white/35 hover:text-background",
                    )}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>
            {variant.note && (
              <p aria-live="polite" className="mt-4 font-body text-sm font-light text-background/60">
                <span className="text-background/85">{variant.name}</span> — {variant.note}
              </p>
            )}
          </fieldset>
        )}

        <button
          type="button"
          onClick={addToCart}
          aria-live="polite"
          className="mt-8 flex min-h-16 items-center justify-center gap-3 bg-accent px-8 font-body text-micro font-semibold tracking-[0.18em] text-foreground uppercase transition-colors duration-300 hover:bg-gold-deep"
        >
          {added ? "Added to your bag ✓" : `Add ${variant.name} to bag — ${formatPrice(price)}`}
        </button>

        {inBag && (
          <button
            type="button"
            onClick={openCart}
            className="mt-3 inline-flex min-h-11 w-fit items-center gap-2 font-body text-micro font-medium tracking-luxe text-accent uppercase underline-offset-4 hover:underline"
          >
            View bag &amp; check out <span aria-hidden="true">&rarr;</span>
          </button>
        )}

        <p className="mt-4 font-body text-micro font-light leading-relaxed text-background/50">
          Secure checkout by Stripe. Complimentary shipping across Canada.
        </p>
      </div>
    </div>
  );
}
