"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { pricingFor, type Pricing } from "@/lib/catalog";
import { isSaleLive, nextSaleBoundary } from "@/lib/sale";

// Pages are statically rendered at build time, so the HTML reflects the sale
// state *at build*. The layout hands that value down here; during hydration we
// render with it (no mismatch), then React immediately re-checks the real
// clock and flips if the sale has started or ended since. A timer fires at the
// exact boundary, so an open tab changes price the second the sale closes.

const SaleContext = createContext(false);

export function SaleProvider({
  serverLive,
  children,
}: {
  serverLive: boolean;
  children: React.ReactNode;
}) {
  return <SaleContext.Provider value={serverLive}>{children}</SaleContext.Provider>;
}

function subscribeToBoundary(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const arm = () => {
    clearTimeout(timer);
    const next = nextSaleBoundary();
    if (next === null) return;
    // setTimeout caps at ~24.8 days; re-arm in steps if the boundary is further.
    const delay = Math.min(next - Date.now() + 50, 2_000_000_000);
    timer = setTimeout(() => {
      onChange();
      arm();
    }, Math.max(0, delay));
  };
  // Sleeping laptops and background tabs drift — re-check on return.
  const onVisible = () => {
    if (document.visibilityState === "visible") {
      onChange();
      arm();
    }
  };
  arm();
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

/** Whether the sale is live right now — hydration-safe. */
export function useSaleLive(): boolean {
  const serverLive = useContext(SaleContext);
  return useSyncExternalStore(
    subscribeToBoundary,
    () => isSaleLive(),
    () => serverLive,
  );
}

/** Live pricing for one product id. */
export function usePricing(productId: string): Pricing | null {
  return pricingFor(productId, useSaleLive());
}

// ── A coarse clock for the countdown ─────────────────────────────────────────
// Minute resolution is deliberate: a ticking seconds counter reads as a
// discount bin, not a house. Null on the server and the hydration pass, so the
// countdown text never mismatches the static HTML.

let minuteNow = Date.now();
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | undefined;

function subscribeToClock(cb: () => void) {
  clockListeners.add(cb);
  if (!clockTimer) {
    minuteNow = Date.now();
    clockTimer = setInterval(() => {
      minuteNow = Date.now();
      for (const l of clockListeners) l();
    }, 15_000);
  }
  return () => {
    clockListeners.delete(cb);
    if (clockListeners.size === 0 && clockTimer) {
      clearInterval(clockTimer);
      clockTimer = undefined;
    }
  };
}

export function useClock(): number | null {
  return useSyncExternalStore(
    subscribeToClock,
    () => minuteNow,
    () => null,
  );
}
