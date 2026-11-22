"use client";

import { formatPrice } from "@/lib/catalog";
import { SALE, timeLeft } from "@/lib/sale";
import { cn } from "@/lib/utils";
import { useClock, usePricing } from "./sale-provider";

/**
 * Sale-aware price. The regular price is struck in muted bone; the live price
 * keeps the incumbent type role. No red, no percentage burst — the strike and
 * the number do the work.
 */
export function PriceTag({
  productId,
  size = "md",
  className,
}: {
  productId: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const pricing = usePricing(productId);
  if (!pricing) return null;
  const { price, was, onSale } = pricing;

  return (
    <span className={cn("inline-flex items-baseline gap-2.5", className)}>
      {was !== undefined && (
        <s
          className={cn(
            "font-body font-light text-background/60 decoration-background/60",
            size === "lg" ? "text-lg" : "text-sm",
          )}
        >
          <span className="sr-only">{onSale ? "Regular price " : "Was "}</span>
          {formatPrice(was)}
        </s>
      )}
      <span
        className={cn(
          size === "lg"
            ? "font-display text-4xl leading-none text-background"
            : "font-body text-lg font-medium text-background",
        )}
      >
        {onSale && <span className="sr-only">{SALE.name} price </span>}
        {formatPrice(price)}
      </span>
    </span>
  );
}

/**
 * "Ends in 2d 14h 32m" — static end label until the browser clock hydrates.
 * `compact` drops the prefix and keeps the two largest units ("2d 14h · left")
 * for tight spaces like the phone announcement bar.
 */
export function SaleCountdown({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const now = useClock();
  if (now === null) {
    return (
      <span className={className}>
        {compact ? "Ends Mon" : `Ends ${SALE.endsLabel}`}
      </span>
    );
  }
  const { days, hours, minutes } = timeLeft(now);
  const parts =
    days > 0
      ? [`${days}d`, `${hours}h`, `${minutes}m`]
      : hours > 0
        ? [`${hours}h`, `${minutes}m`]
        : [`${Math.max(1, minutes)}m`];
  if (compact) {
    return (
      <span className={className}>
        <span className="tabular-nums">{parts.slice(0, 2).join(" ")}</span>
        {" left"}
      </span>
    );
  }
  return (
    <span className={className}>
      {"Ends in "}
      <span className="tabular-nums">{parts.join(" ")}</span>
    </span>
  );
}

/** The small gold mark that says why a price is struck. Renders nothing off-sale. */
export function SaleMark({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const pricing = usePricing(productId);
  if (!pricing?.onSale) return null;
  return (
    <span
      className={cn(
        "border border-accent/50 bg-foreground/75 px-2 py-1 font-body text-micro font-medium tracking-luxe text-accent uppercase backdrop-blur-sm",
        className,
      )}
    >
      {SALE.name}
    </span>
  );
}
