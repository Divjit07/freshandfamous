"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { Grain } from "@/components/site/grain";
import { cn } from "@/lib/utils";
import { PriceTag, SaleCountdown } from "./price-tag";
import { usePricing } from "./sale-provider";

/**
 * The Black Friday chapter — one full-width band, typographic first, with the
 * unboxing still for the gifting season. Renders nothing once the sale ends,
 * so pages fall back to exactly what they were.
 */
export function SaleBand({
  imageSrc,
  imageAlt = "",
  className,
}: {
  imageSrc?: string | null;
  imageAlt?: string;
  /** Outer spacing — lives on the band so it disappears with it. */
  className?: string;
}) {
  const sixEs = usePricing("6es");
  if (!sixEs?.onSale || sixEs.was === undefined) return null;
  const saving = formatPrice(sixEs.was - sixEs.price);

  return (
    <section
      aria-labelledby="sale-band-title"
      className={cn(
        "relative overflow-hidden border-y border-white/10 bg-ink-2 text-background",
        className,
      )}
    >
      <Grain opacity={0.06} />
      {/* Knife-edge light cut — the Collection chapter's own gesture. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[min(60vw,42rem)]"
        style={{
          background:
            "linear-gradient(105deg, transparent 0%, transparent 42%, rgba(212,164,58,0.07) 48%, rgba(242,217,143,0.06) 52%, transparent 58%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[88rem] items-center gap-12 px-8 py-20 md:px-16 md:py-28 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
        {imageSrc && (
          <div className="relative aspect-[4/5] w-full max-w-[24rem] overflow-hidden rounded-[2px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              quality={95}
              // Landscape master cover-cropped to 4:5 — request ~2.2× the frame.
              sizes="(max-width: 1024px) 190vw, 54rem"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-white/10"
            />
          </div>
        )}

        <div>
          <div className="flex items-center gap-4">
            <span className="hidden h-px w-12 rule-gold sm:block" />
            <span className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
              {`${SALE.name} · Through Cyber Monday`}
            </span>
          </div>

          <h2
            id="sale-band-title"
            className="mt-7 max-w-[13ch] text-balance font-display text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[0.98] font-normal tracking-[-0.02em]"
          >
            The signature, at{" "}
            <span className="text-accent italic">{formatPrice(sixEs.price)}.</span>
          </h2>

          <p className="mt-7 max-w-[46ch] font-body text-base leading-relaxed font-light text-background/60 md:text-lg">
            6ES&trade; Extrait de Parfum, For Her and For Him, 50&nbsp;ml.{" "}
            {saving} off every bottle until {SALE.endsLabel.replace(" · ", " at ")}.
            The richest pour the house makes, in a carton with 416 foil-stamped on the spine.
          </p>

          <div className="mt-11 flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-10">
            <Link
              href="/6es"
              className="group relative inline-flex w-fit items-center justify-center gap-3 overflow-hidden border border-accent px-8 py-4 font-body text-micro font-semibold tracking-luxe text-accent uppercase transition-colors duration-500 ease-[var(--ease-quiet)] hover:text-foreground focus-visible:text-foreground"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative">Shop 6ES — {formatPrice(sixEs.price)}</span>
            </Link>

            <div className="flex flex-col gap-1.5">
              <PriceTag productId="6es" />
              <SaleCountdown className="font-body text-micro font-light tracking-luxe text-background/50 uppercase" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A single "Shop 6ES" button that picks up the sale price while it's live —
 * for editorial pages that end on a call to buy.
 */
export function ShopSixEsCta({ className }: { className?: string }) {
  const sixEs = usePricing("6es");
  return (
    <div className={className}>
      <Link
        href="/6es"
        className="group relative inline-flex items-center justify-center gap-3 overflow-hidden border border-accent px-8 py-4 font-body text-micro font-semibold tracking-luxe text-accent uppercase transition-colors duration-500 ease-[var(--ease-quiet)] hover:text-foreground focus-visible:text-foreground"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
        <span className="relative">
          {sixEs?.onSale ? `Shop 6ES™ — ${formatPrice(sixEs.price)}` : "Shop 6ES™"}
        </span>
      </Link>
      {sixEs?.onSale && (
        <p className="mt-5 font-body text-micro font-light tracking-luxe text-background/50 uppercase">
          <span className="text-accent">{SALE.name}</span> &middot;{" "}
          <SaleCountdown />
        </p>
      )}
    </div>
  );
}
