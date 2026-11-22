"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, Minus, Plus, X } from "lucide-react";
import { closeCart, useCart, useCartDrawer } from "@/lib/cart";
import { formatMoney, formatPrice, pricingFor, sellableById } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { useCheckout } from "@/lib/use-checkout";
import { useSaleLive } from "@/components/sale/sale-provider";
import { cn } from "@/lib/utils";

/**
 * The bag, beside the page. Opens on every add so the shopper sees exactly
 * what they have, what they save, and the one step to checkout.
 */
export function CartDrawer() {
  const open = useCartDrawer();
  const { items, hydrated, setQty, remove } = useCart();
  const saleLive = useSaleLive();
  const { checkout, busy, error } = useCheckout();
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const lines = items.map((i) => {
    const pricing = pricingFor(i.productId, saleLive);
    const unit = pricing?.price ?? i.price;
    const saving = pricing?.onSale && pricing.was !== undefined ? (pricing.was - pricing.price) * i.qty : 0;
    return { ...i, pricing, lineTotal: unit * i.qty, saving };
  });
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const savings = lines.reduce((s, l) => s + l.saving, 0);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const sixEs = pricingFor("6es", saleLive);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.();
    };
  }, [open]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={closeCart}
        className={cn(
          "fixed inset-0 z-[70] bg-black/65 transition-opacity duration-500 ease-[var(--ease-quiet)]",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-[71] flex w-full max-w-[27rem] flex-col border-l border-white/10 bg-ink-2 text-background shadow-[-24px_0_60px_-20px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-[var(--ease-quiet)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 id="bag-title" className="font-display text-2xl leading-none">
            Your bag
            {hydrated && count > 0 && (
              <span className="ml-3 font-body text-micro font-medium tracking-luxe text-background/60 tabular-nums">
                {count} {count === 1 ? "item" : "items"}
              </span>
            )}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="-mr-2 flex h-11 w-11 items-center justify-center text-background/70 transition-colors hover:text-accent"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.25} />
          </button>
        </header>

        {savings > 0 && (
          <p className="flex items-center justify-between gap-4 border-b border-accent/25 bg-accent/[0.08] px-6 py-3 font-body text-micro font-medium tracking-luxe text-accent uppercase">
            <span>{SALE.name} savings applied</span>
            <span className="tabular-nums">−{formatMoney(savings)}</span>
          </p>
        )}

        {hydrated && lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <p className="font-display text-3xl leading-tight">Your bag is empty.</p>
            <p className="max-w-[30ch] font-body text-sm font-light text-background/65">
              {sixEs?.onSale
                ? `For ${SALE.name}, 6ES™ Extrait de Parfum is ${formatPrice(sixEs.price)}.`
                : "Start with the signature, or browse the house."}
            </p>
            <div className="flex w-full flex-col gap-3">
              <Link
                href="/6es"
                onClick={closeCart}
                className="flex min-h-12 items-center justify-center bg-accent px-6 font-body text-micro font-semibold tracking-luxe text-foreground uppercase transition-colors hover:bg-gold-deep"
              >
                {sixEs?.onSale ? `Shop 6ES — ${formatPrice(sixEs.price)}` : "Shop 6ES"}
              </Link>
              <Link
                href="/shop"
                onClick={closeCart}
                className="flex min-h-12 items-center justify-center border border-white/20 px-6 font-body text-micro font-medium tracking-luxe text-background/85 uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Shop the house
              </Link>
            </div>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto overscroll-contain px-6">
            {lines.map((l) => (
              <li key={l.id} className="flex gap-4 border-b border-white/10 py-5">
                <Link
                  href={l.href}
                  onClick={closeCart}
                  className="relative aspect-[4/5] w-[4.5rem] shrink-0 overflow-hidden bg-foreground"
                  aria-label={`${l.name}, ${l.variant}`}
                >
                  {l.image ? (
                    <Image src={l.image} alt="" fill sizes="144px" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center font-display text-sm text-background/40">
                      {sellableById(l.productId)?.wordmark ?? "F&F"}
                    </span>
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-lg leading-tight">{l.name}</p>
                      <p className="mt-0.5 font-body text-micro tracking-luxe text-background/60 uppercase">{l.variant}</p>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      {l.saving > 0 && l.pricing?.was !== undefined && (
                        <s className="block font-body text-micro text-background/60 decoration-background/60">
                          <span className="sr-only">Regular price </span>
                          {formatMoney(l.pricing.was * l.qty)}
                        </s>
                      )}
                      <span className="font-body text-sm font-medium">{formatMoney(l.lineTotal)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-white/15">
                      <button
                        type="button"
                        onClick={() => setQty(l.id, l.qty - 1)}
                        aria-label={`One fewer ${l.name}, ${l.variant}`}
                        className="flex h-10 w-10 items-center justify-center text-background/75 transition-colors hover:text-accent"
                      >
                        <Minus aria-hidden="true" size={14} strokeWidth={1.5} />
                      </button>
                      <span className="min-w-6 text-center font-body text-sm tabular-nums" aria-live="polite">
                        {l.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(l.id, Math.min(99, l.qty + 1))}
                        disabled={l.qty >= 99}
                        aria-label={`One more ${l.name}, ${l.variant}`}
                        className="flex h-10 w-10 items-center justify-center text-background/75 transition-colors hover:text-accent disabled:opacity-30"
                      >
                        <Plus aria-hidden="true" size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(l.id)}
                      className="min-h-10 px-1 font-body text-micro tracking-luxe text-background/60 uppercase transition-colors hover:text-accent"
                    >
                      Remove<span className="sr-only"> {l.name}, {l.variant}</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {lines.length > 0 && (
          <footer className="border-t border-white/10 px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <dl className="flex flex-col gap-2 font-body text-sm">
              <div className="flex justify-between">
                <dt className="font-light text-background/70">Shipping</dt>
                <dd className="text-background/85">Complimentary</dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="font-display text-2xl">Total</dt>
                <dd className="font-display text-2xl tabular-nums">{formatMoney(subtotal)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={checkout}
              disabled={busy}
              aria-busy={busy}
              className="mt-4 flex min-h-14 w-full items-center justify-center gap-3 bg-accent px-6 font-body text-micro font-semibold tracking-luxe text-foreground uppercase transition-colors hover:bg-gold-deep disabled:cursor-progress disabled:opacity-70"
            >
              <Lock aria-hidden="true" size={14} strokeWidth={1.75} />
              {busy ? "Opening secure checkout…" : `Checkout — ${formatMoney(subtotal)}`}
            </button>
            {error && (
              <p role="alert" className="mt-3 font-body text-sm leading-relaxed text-accent">
                {error}
              </p>
            )}
            <div className="mt-3 flex items-center justify-between gap-4 font-body text-micro text-background/60">
              <span>Secure payment by Stripe · CAD</span>
              <Link href="/cart" onClick={closeCart} className="underline-offset-4 transition-colors hover:text-accent hover:underline">
                View full bag
              </Link>
            </div>
          </footer>
        )}
      </aside>
    </>
  );
}
