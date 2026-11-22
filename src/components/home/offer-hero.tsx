"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import { usePricing } from "@/components/sale/sale-provider";
import { SegmentedCountdown } from "@/components/sale/segmented-countdown";
import { Grain } from "@/components/site/grain";

const TRUST = [
  { icon: Truck, label: "Free shipping across Canada" },
  { icon: ShieldCheck, label: "Secure checkout by Stripe" },
  { icon: RotateCcw, label: "30-day returns, unopened" },
  { icon: MapPin, label: "Made in Toronto" },
] as const;

/**
 * The homepage's first screen. During the sale it is the offer — the event at
 * full display size, the price, two ways to buy and the real deadline. When the
 * sale ends it becomes the evergreen 6ES hero on its own.
 */
export function OfferHero({ image }: { image: string | null }) {
  const sixEs = usePricing("6es");
  const onSale = Boolean(sixEs?.onSale && sixEs.was !== undefined);
  const price = sixEs?.price ?? 0;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-foreground text-background lg:min-h-[max(100svh,46rem)]">
      {/* Phones: the whole bottle in its beam as a band, copy below on clean ink.
          Desktop: full-bleed, bottle right, copy left. One image, two framings. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[50svh] lg:inset-0 lg:h-auto">
        {image && (
          <Image
            src={image}
            alt="6ES For Him, the gold bottle, standing in a beam of light on black marble"
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover [object-position:86%_60%] lg:[object-position:72%_50%]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,9,0.5)_0%,rgba(12,10,9,0)_30%,rgba(12,10,9,0)_62%,#0c0a09_100%)] lg:bg-[linear-gradient(90deg,#0c0a09_0%,rgba(12,10,9,0.94)_30%,rgba(12,10,9,0.55)_52%,rgba(12,10,9,0)_72%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-foreground to-transparent lg:block" />
      </div>
      <Grain opacity={0.08} />

      <div className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-end px-6 pt-[46svh] pb-10 sm:px-10 lg:justify-center lg:px-16 lg:pt-32 lg:pb-10">
        <div className="max-w-[44rem]">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[0.6875rem] font-semibold tracking-[0.24em] text-accent uppercase sm:text-micro">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
            {onSale ? (
              <>
                <span>Fresh &amp; Famous</span>
                <span className="font-medium text-background/75">Nov 21 – Nov 30, 2026</span>
              </>
            ) : (
              <span>Fresh &amp; Famous · Toronto</span>
            )}
          </p>

          <h1 className="mt-5 font-display text-[clamp(4rem,12vw,8.75rem)] leading-[0.84] font-normal tracking-[-0.035em]">
            {onSale ? (
              <>
                Black <span className="text-accent italic">Friday.</span>
                <span className="sr-only"> 6ES Extrait de Parfum by Fresh &amp; Famous, {formatPrice(price)}.</span>
              </>
            ) : (
              <>
                6ES<span className="align-top text-[0.3em] text-accent">™</span>{" "}
                <span className="block text-[0.42em] leading-[1.05] tracking-[-0.02em] text-background/90 italic">Extrait de Parfum.</span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-[38ch] font-body text-base leading-relaxed font-light text-background/80 md:text-lg">
            {onSale
              ? `6ES™ Extrait de Parfum, For Him and For Her. ${formatPrice(sixEs!.was! - price)} off every bottle, through Cyber Monday.`
              : "One scent, two expressions. The highest concentration a house can pour, built to last the night."}
          </p>

          <div className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <span className="font-display text-[clamp(3.5rem,7vw,5.25rem)] leading-[0.8] tracking-[-0.02em]">
              {onSale && <span className="sr-only">Black Friday price </span>}
              {formatPrice(price)}
            </span>
            {onSale && (
              <span className="flex items-center gap-3 pb-1.5">
                <s className="font-body text-xl font-light text-background/60 decoration-background/60 md:text-2xl">
                  <span className="sr-only">Regular price </span>
                  {formatPrice(sixEs!.was!)}
                </s>
                <span className="bg-accent px-2.5 py-1 font-body text-micro font-semibold tracking-[0.14em] text-foreground uppercase">
                  Save {formatPrice(sixEs!.was! - price)}
                </span>
              </span>
            )}
            <span className="pb-2 font-body text-micro tracking-[0.18em] text-background/65 uppercase">50 ml · 1.7 fl oz</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link
              href="/6es?variant=for-him"
              className="flex min-h-14 items-center justify-center bg-accent px-4 font-body text-micro font-semibold tracking-[0.16em] text-foreground uppercase transition-colors duration-300 hover:bg-gold-deep sm:px-8"
            >
              Shop For Him<span className="hidden sm:inline">&nbsp;— {formatPrice(price)}</span>
            </Link>
            <Link
              href="/6es?variant=for-her"
              className="flex min-h-14 items-center justify-center border border-accent px-4 font-body text-micro font-semibold tracking-[0.16em] text-accent uppercase transition-colors duration-300 hover:bg-accent hover:text-foreground sm:px-8"
            >
              Shop For Her<span className="hidden sm:inline">&nbsp;— {formatPrice(price)}</span>
            </Link>
          </div>

          {onSale && <SegmentedCountdown className="mt-9" />}
        </div>
      </div>

      <ul className="relative grid grid-cols-2 border-t border-white/10 bg-foreground/80 backdrop-blur-md lg:grid-cols-4">
        {TRUST.map(({ icon: Icon, label }, i) => (
          <li
            key={label}
            className={`flex items-center gap-3 px-6 py-4 font-body text-[0.6875rem] tracking-[0.12em] text-background/80 uppercase sm:text-micro lg:justify-center lg:px-4 ${
              i % 2 === 0 ? "border-r border-white/10" : ""
            } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
          >
            <Icon aria-hidden="true" size={16} strokeWidth={1.25} className="shrink-0 text-accent" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
