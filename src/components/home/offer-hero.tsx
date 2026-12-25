"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { usePricing } from "@/components/sale/sale-provider";
import { SegmentedCountdown } from "@/components/sale/segmented-countdown";

const TRUST = ["Free shipping across Canada", "Secure checkout by Stripe", "30-day returns, unopened", "Made in Toronto"];

/**
 * The homepage's first screen. During the sale it is the offer — the event at
 * full display size, the price, two ways to buy and the real deadline. When the
 * sale ends it becomes the evergreen 6ES hero on its own.
 */
export function OfferHero({ image, saleImage }: { image: string | null; saleImage: string | null }) {
  const sixEs = usePricing("6es");
  const onSale = Boolean(sixEs?.onSale && sixEs.was !== undefined);
  const price = sixEs?.price ?? 0;
  const src = (onSale && saleImage) || image;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-foreground text-background lg:min-h-[max(100svh,46rem)]">
      {/* Phones: the whole bottle in its beam as a band, copy below on clean ink.
          Desktop: full-bleed, bottle right, copy left. One image, two framings. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[50svh] lg:inset-0 lg:h-auto">
        {src && (
          <Image
            src={src}
            alt="6ES For Him, the gold bottle, standing in a beam of light on black marble"
            fill
            priority
            sizes="100vw"
            className="object-cover [object-position:86%_60%] lg:[object-position:72%_50%]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-foreground)_50%,transparent)_0%,transparent_30%,transparent_62%,var(--color-foreground)_100%)] lg:bg-[linear-gradient(90deg,var(--color-foreground)_0%,color-mix(in_srgb,var(--color-foreground)_94%,transparent)_30%,color-mix(in_srgb,var(--color-foreground)_55%,transparent)_52%,transparent_72%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-foreground to-transparent lg:block" />
      </div>

      <div className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-end px-6 pt-[46svh] pb-10 sm:px-10 lg:justify-center lg:px-16 lg:pt-32 lg:pb-10">
        <div className="max-w-[44rem]">
          <h1 className="font-display text-[clamp(4rem,10vw,7.5rem)] leading-[0.84] font-normal tracking-[-0.035em]">
            {onSale ? (
              <>
                {SALE.name}.
                <span className="sr-only"> 6ES Extrait de Parfum by Fresh &amp; Famous, {formatPrice(price)}.</span>
              </>
            ) : (
              <>
                6ES<span className="align-top text-[0.3em] text-accent">™</span>{" "}
                <span className="block text-[0.42em] leading-[1.05] tracking-[-0.02em] text-background/90">Extrait de Parfum.</span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-[38ch] font-body text-base leading-relaxed font-normal text-background/80 md:text-lg">
            {onSale
              ? `6ES™ Extrait de Parfum, For Him and For Her. ${formatPrice(sixEs!.was! - price)} off every bottle, through New Year’s Eve.`
              : "One scent, two expressions, built to last the night."}
          </p>

          <div className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <span className="font-display text-[clamp(3.5rem,7vw,5.25rem)] leading-[0.8] tracking-[-0.02em]">
              {onSale && <span className="sr-only">{SALE.name} price </span>}
              {formatPrice(price)}
            </span>
            {onSale && (
              <span className="flex items-center gap-3 pb-1.5">
                <s className="font-body text-xl font-normal text-background/70 decoration-background/60 md:text-2xl">
                  <span className="sr-only">Regular price </span>
                  {formatPrice(sixEs!.was!)}
                </s>
                <span className="bg-accent px-2.5 py-1 font-body text-micro font-semibold text-foreground">
                  Save {formatPrice(sixEs!.was! - price)}
                </span>
              </span>
            )}
            <span className="pb-2 font-body text-micro text-background/70">50 ml / 1.7 fl oz</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link
              href="/6es?variant=for-him"
              className="flex min-h-14 items-center justify-center bg-accent px-4 font-body text-micro font-semibold text-foreground transition-colors duration-300 hover:bg-gold-deep sm:px-8"
            >
              Shop For Him
            </Link>
            <Link
              href="/6es?variant=for-her"
              className="flex min-h-14 items-center justify-center border border-accent px-4 font-body text-micro font-semibold text-accent transition-colors duration-300 hover:bg-accent hover:text-foreground sm:px-8"
            >
              Shop For Her
            </Link>
          </div>

          {onSale && <SegmentedCountdown className="mt-9" />}
        </div>
      </div>

      <ul className="mx-auto grid w-full max-w-[88rem] grid-cols-2 gap-x-6 gap-y-2 border-t border-white/10 px-5 py-5 md:px-16 lg:flex lg:justify-between">
        {TRUST.map((label) => (
          <li key={label} className="font-body text-micro text-background/80">{label}</li>
        ))}
      </ul>
    </section>
  );
}
