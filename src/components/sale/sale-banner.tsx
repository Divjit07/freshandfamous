"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { SaleCountdown } from "./price-tag";
import { usePricing } from "./sale-provider";

/**
 * Site-wide announcement — one quiet line in the header. Black on black with
 * a gold hairline: the house's own palette is already the Black Friday palette,
 * so the sale reads as an edition, not a takeover.
 */
export function SaleBanner() {
  const pricing = usePricing("6es");
  if (!pricing?.onSale || pricing.was === undefined) return null;

  return (
    <Link
      href="/6es"
      className="group relative flex h-9 items-center justify-center gap-2.5 overflow-hidden bg-ink-2 px-4 font-body text-[0.6875rem] font-medium tracking-[0.12em] text-background/80 uppercase transition-colors duration-300 hover:text-background sm:gap-3 sm:tracking-[0.16em] md:gap-4 md:text-micro md:tracking-luxe"
    >
      <span className="whitespace-nowrap text-accent">{SALE.name}</span>
      <span aria-hidden="true" className="h-3 w-px bg-white/15" />
      <span className="whitespace-nowrap">
        <span className="hidden sm:inline">6ES Extrait </span>
        <span className="sm:hidden">6ES </span>
        <s className="text-background/60 decoration-background/60">
          <span className="sr-only">regular price </span>
          {formatPrice(pricing.was)}
        </s>{" "}
        <span className="text-background">{formatPrice(pricing.price)}</span>
      </span>
      <span aria-hidden="true" className="h-3 w-px bg-white/15" />
      <SaleCountdown compact className="whitespace-nowrap text-background/60 md:hidden" />
      <SaleCountdown className="hidden whitespace-nowrap text-background/60 md:inline" />
      <span
        aria-hidden="true"
        className="text-accent transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:translate-x-1"
      >
        &rarr;
      </span>
      {/* The gold hairline that seats the bar on the header below. */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px rule-gold opacity-70" />
    </Link>
  );
}
