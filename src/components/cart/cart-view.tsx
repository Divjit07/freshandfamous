"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatMoney, formatPrice, pricingFor, sellableById } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { useSaleLive } from "@/components/sale/sale-provider";
import { SaleCountdown } from "@/components/sale/price-tag";
import { cn } from "@/lib/utils";
import { trackBeginCheckout } from "@/lib/analytics";

export function CartView({ thumbs }: { thumbs: Record<string, string | null> }) {
  const { items, hydrated, setQty, remove } = useCart();
  const saleLive = useSaleLive();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Price every line from the catalog at render time — a bag saved last week
  // must show today's price, which is exactly what Stripe will charge.
  const priced = items.map((i) => {
    const pricing = pricingFor(i.productId, saleLive);
    const unitPrice = pricing?.price ?? i.price;
    const saving = pricing?.onSale && pricing.was !== undefined ? pricing.was - pricing.price : 0;
    return { ...i, pricing, lineTotal: unitPrice * i.qty, lineSaving: saving * i.qty };
  });
  const subtotal = priced.reduce((s, i) => s + i.lineTotal, 0);
  const savings = priced.reduce((s, i) => s + i.lineSaving, 0);

  async function checkout() {
    setBusy(true);
    setError(null);
    trackBeginCheckout(
      subtotal,
      priced.map((i) => ({
        item_id: i.productId,
        item_name: i.name,
        item_variant: i.variant,
        price: i.pricing?.price ?? i.price,
        quantity: i.qty,
      })),
    );
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            variant: i.variant,
            qty: i.qty,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Checkout is unavailable right now. Please try again.");
      }
      window.location.assign(data.url);
    } catch (e) {
      setError(
        e instanceof Error && e.message !== "Failed to fetch"
          ? e.message
          : "We couldn't reach checkout. Check your connection and try again.",
      );
      setBusy(false);
    }
  }

  // Pre-hydration: hold the layout so the badge/count don't flash.
  if (!hydrated) {
    return <div className="min-h-[60svh]" aria-hidden="true" />;
  }

  if (items.length === 0) return <EmptyCart saleLive={saleLive} />;

  return (
    <div className="mx-auto max-w-[88rem] px-8 pt-36 pb-28 md:px-16 md:pt-44 md:pb-36">
      <div className="flex items-center gap-4">
        <span className="h-px w-12 rule-gold" />
        <span className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
          Your Cart
        </span>
      </div>
      <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4rem)] leading-none font-normal tracking-[-0.02em]">
        The bag.
      </h1>

      <div className="mt-14 grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
        {/* Line items */}
        <ul className="border-t border-white/10">
          {priced.map((i) => {
            const thumb = thumbs[`${i.productId}:${i.variant}`] ?? thumbs[i.productId] ?? null;
            const wordmark = sellableById(i.productId)?.wordmark ?? "F&F";
            return (
              <li
                key={i.id}
                className="flex gap-5 border-b border-white/10 py-7 md:gap-7"
              >
                <Link
                  href={i.href}
                  aria-label={`${i.name}, ${i.variant}`}
                  className="relative flex aspect-[4/5] w-20 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-white/12 bg-gradient-to-b from-white/[0.05] to-transparent md:w-24"
                >
                  {thumb ? (
                    <Image
                      src={thumb}
                      alt=""
                      fill
                      // Landscape masters, cover-cropped to 4:5 — over-request.
                      sizes="240px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-display text-lg font-light tracking-[0.1em] text-background/25">
                      {wordmark}
                    </span>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="font-display text-xl leading-tight text-background md:text-2xl">
                        <Link href={i.href} className="transition-colors duration-300 hover:text-accent">
                          {i.name}
                        </Link>
                      </h2>
                      <p className="mt-1 font-body text-micro font-light tracking-luxe text-background/50 uppercase">
                        {i.variant} · {i.unit}
                      </p>
                      {i.pricing?.onSale && (
                        <p className="mt-2 font-body text-micro font-medium tracking-luxe text-accent uppercase">
                          {SALE.name} price
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      {i.lineSaving > 0 && i.pricing?.was !== undefined && (
                        <s className="font-body text-sm font-light text-background/60 tabular-nums decoration-background/40">
                          <span className="sr-only">Regular price </span>
                          {formatMoney(i.pricing.was * i.qty)}
                        </s>
                      )}
                      <span className="font-body text-base font-medium text-background tabular-nums">
                        {formatMoney(i.lineTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center border border-white/15">
                      <Stepper
                        label={`Decrease quantity of ${i.name}, ${i.variant}`}
                        onClick={() => setQty(i.id, i.qty - 1)}
                      >
                        −
                      </Stepper>
                      <span
                        aria-live="polite"
                        className="min-w-8 text-center font-body text-sm text-background tabular-nums"
                      >
                        <span className="sr-only">Quantity </span>
                        {i.qty}
                      </span>
                      <Stepper
                        label={`Increase quantity of ${i.name}, ${i.variant}`}
                        onClick={() => setQty(i.id, Math.min(99, i.qty + 1))}
                        disabled={i.qty >= 99}
                      >
                        +
                      </Stepper>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(i.id)}
                      className="min-h-11 px-1 font-body text-eyebrow font-medium tracking-luxe text-background/60 uppercase transition-colors duration-300 hover:text-accent"
                    >
                      Remove<span className="sr-only"> {i.name}, {i.variant}</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary */}
        <aside className="lg:pt-2">
          <div className="border border-white/10 p-8">
            <h2 className="font-body text-eyebrow font-semibold tracking-luxe text-accent uppercase">
              Summary
            </h2>
            <dl className="mt-6 flex flex-col gap-4">
              <div className="flex items-baseline justify-between">
                <dt className="font-body text-sm font-light text-background/60">
                  Subtotal
                </dt>
                <dd className="font-body text-base text-background tabular-nums">
                  {formatMoney(subtotal)}
                </dd>
              </div>
              {savings > 0 && (
                <div className="flex items-baseline justify-between">
                  <dt className="font-body text-sm font-light text-accent">
                    {SALE.name} savings
                  </dt>
                  <dd className="font-body text-base text-accent tabular-nums">
                    −{formatMoney(savings)}
                  </dd>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <dt className="font-body text-sm font-light text-background/60">
                  Shipping
                </dt>
                <dd className="font-body text-micro font-light tracking-luxe text-background/60 uppercase">
                  Complimentary
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-6">
              <span className="font-display text-2xl text-background">Total</span>
              <span className="font-display text-2xl text-background tabular-nums">
                {formatMoney(subtotal)}
              </span>
            </div>
            <p className="mt-2 text-right font-body text-micro font-light text-background/60">
              CAD · Taxes, where applicable, are shown at checkout.
            </p>

            <button
              type="button"
              onClick={checkout}
              disabled={busy}
              aria-busy={busy}
              className="group relative mt-8 flex w-full items-center justify-center gap-3 overflow-hidden border border-accent px-8 py-5 font-body text-micro font-semibold tracking-luxe text-accent uppercase transition-colors duration-500 ease-[var(--ease-quiet)] hover:text-foreground focus-visible:text-foreground disabled:cursor-progress disabled:opacity-60"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative">
                {busy ? "Taking you to secure checkout…" : "Proceed to checkout"}
              </span>
            </button>

            {error && (
              <p role="alert" className="mt-4 font-body text-sm leading-relaxed text-accent">
                {error}
              </p>
            )}

            <p className="mt-5 font-body text-micro font-light leading-relaxed text-background/50">
              Secure payment by Stripe. Shipping across Canada and the US.
            </p>
            {savings > 0 && (
              <p className="mt-3 font-body text-micro font-light tracking-luxe text-background/50 uppercase">
                <span className="text-accent">{SALE.name}</span> &middot;{" "}
                <SaleCountdown />
              </p>
            )}
          </div>

          <Link
            href="/shop"
            className="mt-6 inline-flex min-h-11 items-center font-body text-micro font-medium tracking-luxe text-background/60 uppercase transition-colors duration-300 hover:text-accent"
          >
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Stepper({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="flex h-11 w-11 items-center justify-center font-body text-lg text-background/70 transition-colors duration-300 hover:bg-white/[0.04] hover:text-accent disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-background/70"
    >
      {children}
    </button>
  );
}

function EmptyCart({ saleLive }: { saleLive: boolean }) {
  const sixEs = pricingFor("6es", saleLive);
  return (
    <div className="relative flex min-h-[70svh] items-center justify-center px-8 pt-24 text-center">
      <div className="flex flex-col items-center">
        <span className="font-display text-6xl font-light tracking-[0.15em] text-background/15">
          6ES
        </span>
        <div className="mt-8 h-px w-16 rule-gold" />
        <h1 className="mt-8 font-display text-[clamp(2rem,5vw,3.25rem)] leading-tight font-normal">
          Your cart is quiet.
        </h1>
        <p className="mt-5 max-w-[40ch] font-body text-base leading-relaxed font-light text-background/60">
          {sixEs?.onSale
            ? `Nothing here yet. For ${SALE.name}, the signature is ${formatPrice(sixEs.price)} — start there, or browse the house.`
            : "Nothing here yet. Start with the signature, or browse the house."}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/6es"
            className={cn(
              "group relative inline-flex items-center justify-center gap-3 overflow-hidden border border-accent px-8 py-4 font-body text-micro font-semibold tracking-luxe text-accent uppercase transition-colors duration-500 ease-[var(--ease-quiet)] hover:text-foreground focus-visible:text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
            <span className="relative">
              {sixEs?.onSale ? `Shop 6ES — ${formatPrice(sixEs.price)}` : "Discover 6ES"}
            </span>
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center border-b border-white/20 px-2 py-4 font-body text-micro font-medium tracking-luxe text-background/70 uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Browse the house
          </Link>
        </div>
      </div>
    </div>
  );
}
