"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { pricingFor } from "@/lib/catalog";
import { trackBeginCheckout } from "@/lib/analytics";
import { useSaleLive } from "@/components/sale/sale-provider";

/**
 * Starts Stripe Checkout for the current bag. Shared by the bag drawer and the
 * bag page so both behave — and report errors — identically.
 */
export function useCheckout() {
  const { items } = useCart();
  const saleLive = useSaleLive();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    if (busy || items.length === 0) return;
    setBusy(true);
    setError(null);
    const lines = items.map((i) => {
      const price = pricingFor(i.productId, saleLive)?.price ?? i.price;
      return { item_id: i.productId, item_name: i.name, item_variant: i.variant, price, quantity: i.qty };
    });
    trackBeginCheckout(
      lines.reduce((s, l) => s + l.price * l.quantity, 0),
      lines,
    );
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, variant: i.variant, qty: i.qty })),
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

  return { checkout, busy, error };
}
