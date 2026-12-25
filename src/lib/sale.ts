// Christmas 2026 — the single source of truth for the sale.
//
// Isomorphic on purpose: the checkout route reads it on the server to decide
// what Stripe charges, and the storefront reads it in the browser to decide
// what the customer sees. Both use the same clock rule, so the moment the sale
// ends, prices revert everywhere — no redeploy, no one has to remember.
//
// Times are fixed instants (Toronto is on EST, UTC−5, all of late December).

export type Sale = {
  id: string;
  name: string;
  /** Inclusive start, epoch ms. */
  startsAt: number;
  /** Exclusive end, epoch ms. */
  endsAt: number;
  /** Human end time, for copy that renders before the countdown hydrates. */
  endsLabel: string;
  /** Last sale day (Toronto), ISO date — structured data's priceValidUntil. */
  lastDay: string;
  /** Sale unit price (CAD) per sellable product id. */
  prices: Record<string, number>;
};

export const SALE: Sale = {
  id: "christmas-2026",
  name: "Christmas",
  startsAt: Date.parse("2026-12-25T00:00:00-05:00"),
  // Runs through New Year's Eve: Thu Dec 31, 11:59:59 PM in Toronto.
  endsAt: Date.parse("2027-01-01T00:00:00-05:00"),
  endsLabel: "Thu, Dec 31 · 11:59 PM ET",
  lastDay: "2026-12-31",
  prices: { "6es": 75 },
};

export function isSaleLive(now: number = Date.now()): boolean {
  return now >= SALE.startsAt && now < SALE.endsAt;
}

/** The next instant the sale flips state (start or end), or null if it's over. */
export function nextSaleBoundary(now: number = Date.now()): number | null {
  if (now < SALE.startsAt) return SALE.startsAt;
  if (now < SALE.endsAt) return SALE.endsAt;
  return null;
}

/** Remaining time split for a quiet countdown. */
export function timeLeft(now: number = Date.now()) {
  const ms = Math.max(0, SALE.endsAt - now);
  const minutes = Math.floor(ms / 60_000);
  return {
    ms,
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  };
}
