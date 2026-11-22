// GA4 + Google Ads events through the Google tag (gtag.js).
//
// Every call is a no-op until the tag IDs are set in Vercel, so the shop works
// identically with or without tracking. Event names and parameters follow the
// GA4 ecommerce schema, which Google Ads imports for conversions and bidding.

type GtagItem = {
  item_id: string;
  item_name: string;
  item_variant?: string;
  item_brand?: string;
  price?: number;
  quantity?: number;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const ADS_PURCHASE_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL ?? "";

function gtag(...args: unknown[]) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag(...args);
}

const CURRENCY = "CAD";

export function trackViewItem(item: GtagItem) {
  gtag("event", "view_item", { currency: CURRENCY, value: item.price ?? 0, items: [item] });
}

export function trackAddToCart(item: GtagItem) {
  const qty = item.quantity ?? 1;
  gtag("event", "add_to_cart", {
    currency: CURRENCY,
    value: (item.price ?? 0) * qty,
    items: [{ ...item, quantity: qty }],
  });
}

export function trackBeginCheckout(value: number, items: GtagItem[]) {
  gtag("event", "begin_checkout", { currency: CURRENCY, value, items });
}

/**
 * Purchase — fired once per Stripe session (guarded in localStorage so a
 * refresh of the confirmation page doesn't double-count revenue).
 */
export function trackPurchase(order: {
  transactionId: string;
  value: number;
  currency: string;
  items: GtagItem[];
}) {
  // No tag configured — don't mark the order as reported.
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const key = `ff-purchase-${order.transactionId}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch {
    // Storage blocked — still record the purchase once for this page view.
  }
  gtag("event", "purchase", {
    transaction_id: order.transactionId,
    value: order.value,
    currency: order.currency,
    items: order.items,
  });
  if (ADS_ID && ADS_PURCHASE_LABEL) {
    gtag("event", "conversion", {
      send_to: `${ADS_ID}/${ADS_PURCHASE_LABEL}`,
      value: order.value,
      currency: order.currency,
      transaction_id: order.transactionId,
    });
  }
}
