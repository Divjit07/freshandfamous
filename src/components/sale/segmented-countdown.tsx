"use client";

import { SALE, timeLeft } from "@/lib/sale";
import { useClock } from "./sale-provider";
import { cn } from "@/lib/utils";

/**
 * Days · hours · minutes to the sale's real deadline. Shows dashes until the
 * browser clock hydrates, so the static HTML never claims a stale number.
 */
export function SegmentedCountdown({ className, compact = false }: { className?: string; compact?: boolean }) {
  const now = useClock();
  const t = now === null ? null : timeLeft(now);
  const cells: [string, number | null][] = [
    ["Days", t?.days ?? null],
    ["Hours", t?.hours ?? null],
    ["Min", t?.minutes ?? null],
  ];
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}>
      <div className="flex" role="timer" aria-label={`Offer ends ${SALE.endsLabel}`}>
        {cells.map(([label, v], i) => (
          <div
            key={label}
            className={cn(
              "flex flex-col items-center border border-white/15 bg-foreground/50",
              compact ? "min-w-[3.6rem] px-2.5 py-2" : "min-w-[4.25rem] px-3 py-2.5",
              i > 0 && "-ml-px",
            )}
          >
            <span className={cn("font-display leading-none tabular-nums", compact ? "text-2xl" : "text-3xl")}>
              {v === null ? "––" : String(v).padStart(2, "0")}
            </span>
            <span className="mt-1.5 font-body text-[0.625rem] font-medium tracking-[0.2em] text-background/65 uppercase">{label}</span>
          </div>
        ))}
      </div>
      <p className="font-body text-micro leading-relaxed text-background/70">
        Offer ends
        <br />
        <span className="text-background">{SALE.endsLabel}</span>
      </p>
    </div>
  );
}
