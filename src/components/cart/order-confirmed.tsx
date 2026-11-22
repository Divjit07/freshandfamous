"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { trackPurchase } from "@/lib/analytics";

export type OrderSummary =
  | {
      status: "paid";
      email?: string;
      total?: string;
      /** Present when Stripe confirmed the session — feeds purchase tracking. */
      transactionId?: string;
      value?: number;
      currency?: string;
      items?: { item_id: string; item_name: string; item_variant?: string; price: number; quantity: number }[];
    }
  | { status: "pending" }
  | { status: "unknown" };

export function OrderConfirmed({ order }: { order: OrderSummary }) {
  const { clear, hydrated } = useCart();
  const paid = order.status === "paid";

  // Only a confirmed payment empties the bag.
  useEffect(() => {
    if (hydrated && paid) clear();
  }, [hydrated, paid, clear]);

  // Revenue for GA4 and the Google Ads conversion — only for a session Stripe
  // confirmed, and once per order (guarded inside trackPurchase).
  useEffect(() => {
    if (order.status !== "paid" || !order.transactionId) return;
    trackPurchase({
      transactionId: order.transactionId,
      value: order.value ?? 0,
      currency: order.currency ?? "CAD",
      items: order.items ?? [],
    });
  }, [order]);

  if (!paid) {
    return (
      <div className="relative flex min-h-[80svh] items-center justify-center px-8 pt-24 text-center">
        <div className="flex flex-col items-center">
          <span className="font-body text-eyebrow font-semibold tracking-luxe text-accent uppercase">
            {order.status === "pending" ? "Payment pending" : "Checkout"}
          </span>
          <div className="mt-6 h-px w-16 rule-gold" />
          <h1 className="mt-8 max-w-[18ch] text-balance font-display text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.02] font-normal">
            {order.status === "pending"
              ? "Your payment is still processing."
              : "We couldn't find that order."}
          </h1>
          <p className="mt-6 max-w-[44ch] font-body text-base leading-relaxed font-light text-background/60">
            {order.status === "pending"
              ? "Stripe will email your receipt as soon as it clears. Your bag is saved in the meantime."
              : "If you completed a payment, your receipt is on its way by email. Your bag is still saved."}
          </p>
          <Link
            href="/cart"
            className="mt-10 inline-flex items-center border-b border-white/20 px-2 py-3 font-body text-micro font-medium tracking-luxe text-background/70 uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Return to your bag
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[80svh] items-center justify-center px-8 pt-24 text-center">
      <div className="flex flex-col items-center">
        <span className="font-body text-eyebrow font-semibold tracking-luxe text-accent uppercase">
          Order confirmed
        </span>
        <div className="mt-6 h-px w-16 rule-gold" />
        <h1 className="mt-8 max-w-[16ch] text-balance font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] font-normal">
          Thank you. The house is on its way.
        </h1>
        <p className="mt-6 max-w-[42ch] font-body text-base leading-relaxed font-light text-background/60">
          {order.email ? (
            <>
              A receipt is headed to{" "}
              <span className="text-background">{order.email}</span>, with
              tracking once your order leaves the studio.
            </>
          ) : (
            "A receipt is headed to your inbox, with tracking once your order leaves the studio."
          )}{" "}
          Wear it well — you were born to stand out.
        </p>

        {order.total && (
          <dl className="mt-10 flex flex-col gap-1.5 border border-white/10 px-8 py-5">
            <dt className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
              Paid
            </dt>
            <dd className="font-display text-2xl text-background tabular-nums">
              {order.total}
            </dd>
          </dl>
        )}

        <Link
          href="/"
          className="mt-10 inline-flex items-center border-b border-white/20 px-2 py-3 font-body text-micro font-medium tracking-luxe text-background/70 uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          Back to Fresh &amp; Famous
        </Link>
      </div>
    </div>
  );
}
