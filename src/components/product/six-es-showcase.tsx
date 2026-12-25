"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { lines, formatPrice, sixEsVariants } from "@/lib/catalog";
import { openCart, useCart } from "@/lib/cart";
import { SALE } from "@/lib/sale";
import { cn } from "@/lib/utils";
import { usePricing } from "@/components/sale/sale-provider";
import { PriceTag } from "@/components/sale/price-tag";
import { SegmentedCountdown } from "@/components/sale/segmented-countdown";
import { trackAddToCart, trackViewItem } from "@/lib/analytics";

const line = lines.find((l) => l.id === "6es")!;
const VARIANT_DETAILS = sixEsVariants;
const SLUG_TO_VARIANT: Record<string, string> = { "for-him": "For Him", "for-her": "For Her" };
const noopSubscribe = () => () => {};

export function SixEsShowcase({
  images,
}: {
  images: Record<string, string | null>;
}) {
  // Deep links from the hero and menus (/6es?variant=for-him). Read through an
  // external store: the static HTML renders the default, the browser the link's.
  const urlVariant = useSyncExternalStore(
    noopSubscribe,
    () => SLUG_TO_VARIANT[new URLSearchParams(window.location.search).get("variant") ?? ""] ?? null,
    () => null,
  );
  const [picked, setVariant] = useState<string | null>(null);
  const variant = picked ?? urlVariant ?? line.variants[0];
  const details = VARIANT_DETAILS[variant as keyof typeof VARIANT_DETAILS];
  const [added, setAdded] = useState(false);
  const { add, items } = useCart();
  const inBag = items.some((i) => i.productId === "6es");
  const pricing = usePricing("6es") ?? { price: line.price, was: line.was, onSale: false };
  const onSale = pricing.onSale && pricing.was !== undefined;

  useEffect(() => {
    trackViewItem({ item_id: "6es", item_name: line.name, item_brand: "Fresh & Famous", price: pricing.price });
    // Once per page view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addToCart() {
    trackAddToCart({
      item_id: "6es",
      item_name: line.name,
      item_brand: "Fresh & Famous",
      item_variant: variant,
      price: pricing.price,
    });
    add({
      id: `6es:${variant}`,
      productId: "6es",
      name: line.name,
      variant,
      unit: line.unit,
      price: pricing.price,
      href: `${line.href}?variant=${variant === "For Him" ? "for-him" : "for-her"}`,
      image: images[variant] ?? undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Visual — both variants stacked, cross-fading on selection */}
      <div className="flex items-start justify-center lg:sticky lg:top-[calc(var(--header-h,6rem)+1.5rem)] lg:self-start">
        <div className="relative flex w-full max-w-[560px] flex-col items-center">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 z-10 border border-white/12" />
            {onSale && (
              <span className="absolute top-4 left-4 z-20 bg-accent px-3 py-1.5 font-body text-[0.6875rem] font-semibold text-foreground">
                {SALE.name} · Save {formatPrice(pricing.was! - pricing.price)}
              </span>
            )}
            {line.variants.map((v) => {
              const active = v === variant;
              const src = images[v];
              return (
                <div
                  key={v}
                  aria-hidden={!active}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-[var(--ease-quiet)]",
                    active ? "opacity-100" : "opacity-0",
                  )}
                >
                  {src ? (
                    <Image
                      src={src}
                      alt={`6ES™ Extrait de Parfum — ${v}`}
                      fill
                      priority={active}
                      sizes="(max-width: 1024px) 100vw, 1080px"
                      style={{ objectPosition: v === "For Her" ? "center" : "68% 55%" }}
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-ink-2">
                      <span className="font-display text-6xl font-light text-background/20">6ES</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Buy */}
      <div className="flex min-w-0 flex-col">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-body text-micro text-background/70">
            <li><Link href="/" className="transition-colors hover:text-accent">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/shop#fragrance" className="transition-colors hover:text-accent">Fragrance</Link></li>
            <li aria-hidden="true" className="hidden sm:block">/</li>
            <li aria-current="page" className="hidden text-background/80 sm:block">6ES™</li>
          </ol>
        </nav>
        <h1 className="mt-6 font-display text-[clamp(3rem,6vw,4.75rem)] leading-[0.95] font-normal tracking-[-0.02em]">
          6ES<span className="align-super text-2xl text-accent">™</span>{" "}
          <span className="text-background/90">{variant}</span>
        </h1>
        <p className="mt-3 font-display text-2xl leading-tight font-light text-background/85">{details.subtitle}</p>

        {/* Price and offer */}
        {onSale ? (
          <div className="mt-8 border border-accent/45 bg-accent/[0.06] p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-body text-micro font-semibold text-accent">{SALE.name}</span>
              <span className="bg-accent px-2.5 py-1 font-body text-micro font-semibold text-foreground">
                Save {formatPrice(pricing.was! - pricing.price)}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-display text-6xl leading-[0.85] tracking-[-0.02em]">
                <span className="sr-only">{SALE.name} price </span>
                {formatPrice(pricing.price)}
              </span>
              <s className="font-body text-xl font-normal text-background/70 decoration-background/60">
                <span className="sr-only">Regular price </span>
                {formatPrice(pricing.was!)}
              </s>
              <span className="font-body text-micro text-background/70">{line.unit}</span>
            </div>
            <SegmentedCountdown compact className="mt-5" />
          </div>
        ) : (
          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <PriceTag productId="6es" size="lg" />
            <span className="font-body text-micro text-background/70">{line.unit}</span>
          </div>
        )}

        {/* Expression */}
        <fieldset className="mt-8">
          <legend className="font-body text-micro font-semibold text-accent">Choose your expression</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {line.variants.map((v) => {
              const active = v === variant;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  aria-pressed={active}
                  className={cn(
                    "flex min-h-14 flex-col items-start justify-center border px-4 py-3 text-left transition-colors duration-300 ease-[var(--ease-quiet)]",
                    active
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-white/15 text-background/80 hover:border-white/40 hover:text-background",
                  )}
                >
                  <span className="font-body text-micro font-semibold">{v}</span>
                  <span className={cn("mt-0.5 font-body text-xs", active ? "text-accent/85" : "text-background/70")}>
                    {VARIANT_DETAILS[v as keyof typeof VARIANT_DETAILS].subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Add to bag */}
        <button
          type="button"
          onClick={addToCart}
          aria-live="polite"
          className={cn(
            "mt-6 flex min-h-16 items-center justify-center gap-3 px-8 font-body text-micro font-semibold transition-colors duration-300",
            "bg-accent text-foreground hover:bg-gold-deep",
          )}
        >
          {added ? "Added to your bag" : `Add ${variant} to bag, ${formatPrice(pricing.price)}`}
        </button>
        {inBag && (
          <button
            type="button"
            onClick={openCart}
            className="mt-3 inline-flex min-h-11 w-fit items-center gap-2 font-body text-micro font-medium text-accent underline-offset-4 hover:underline"
          >
            View bag &amp; check out
          </button>
        )}

        <ul className="mt-5 grid gap-2 border-y border-white/10 py-4 font-body text-sm text-background/75 sm:grid-cols-2">
          <li className="flex items-center gap-2">Secure checkout by Stripe</li>
          <li className="flex items-center gap-2">Free shipping across Canada</li>
          <li className="flex items-center gap-2">Ships to Canada &amp; the US</li>
          <li className="flex items-center gap-2">30-day returns, unopened</li>
        </ul>

        {/* The scent */}
        <p className="mt-8 max-w-[52ch] font-body text-base leading-relaxed font-normal text-background/75">{details.description}</p>

        <dl className="mt-6 grid grid-cols-3 border-y border-white/10">
          {([
            ["Top", details.notes.top],
            ["Heart", details.notes.middle],
            ["Base", details.notes.base],
          ] as const).map(([label, notes], i) => (
            <div key={label} className={cn("flex flex-col gap-1.5 py-5", i > 0 && "border-l border-white/10 pl-4", i < 2 && "pr-3")}>
              <dt className="font-body text-[0.6875rem] font-semibold text-accent">{label}</dt>
              <dd className="font-body text-sm leading-snug font-normal text-background/85">{notes.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
