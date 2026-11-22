import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Grain } from "@/components/site/grain";
import { SaleBand } from "@/components/sale/sale-band";
import { ProductCard } from "@/components/product/product-card";
import { PRODUCT_PATHS } from "@/lib/catalog";
import { findAsset } from "@/lib/assets";
import { SHOP_CATEGORIES, type ShopCategory } from "@/lib/shop-entries";
import { resolvedEntries } from "@/lib/shop-entries.server";

export const metadata: Metadata = {
  title: "Shop Perfume, Car Air Fresheners & Body Mist",
  description:
    "Shop 6ES™ extrait de parfum, MAG420™ magnesium air freshener, Mr Fresh car air fresheners, Caribbean island hangs and air & body mist. Free shipping in Canada.",
  alternates: { canonical: "/shop" },
};

/** One editorial photograph per category — the reason to browse, not another product. */
const EDITORIAL: Record<ShopCategory, { image: string; alt: string; kicker: string; title: string; line: string; href: string; cta: string }> = {
  fragrance: {
    image: "products/6es-unboxing",
    alt: "A hand lifting 6ES from its carton",
    kicker: "Ready to gift",
    title: "Arrives in its carton.",
    line: "416 foil-stamped on the spine. Toronto, in your hands.",
    href: PRODUCT_PATHS["6es"],
    cta: "Shop 6ES",
  },
  "air-body": {
    image: "mr-fresh/retail-mood-garden",
    alt: "Mr Fresh mist scents among garden props",
    kicker: "Eight moods",
    title: "From Ocean Fresh to Baby Powder.",
    line: "Dressed each morning, carried all day.",
    href: PRODUCT_PATHS["retail-can"],
    cta: "Choose a scent",
  },
  car: {
    image: "mr-fresh/black-ice-cabin",
    alt: "Mr Fresh Black Ice hanging in a car cabin",
    kicker: "Black Ice",
    title: "Rides shotgun.",
    line: "Cool, clean and made for the night drive.",
    href: PRODUCT_PATHS["car-hang"],
    cta: "Shop the hang",
  },
};

export default function ShopPage() {
  const unboxSrc = findAsset("products/6es-unboxing");
  const pairSrc = findAsset("products/6es");
  const shelf = findAsset("mr-fresh/retail-shelf-mix");

  return (
    <div className="bg-foreground text-background">
      {/* Intro */}
      <section className="relative overflow-hidden">
        {pairSrc && (
          <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
            <Image
              src={pairSrc}
              alt="6ES For Her and For Him, floating"
              fill
              priority
              quality={90}
              sizes="58vw"
              className="object-cover [object-position:55%_45%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/40 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground to-transparent" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_15%_0%,rgba(212,164,58,0.12),transparent_70%)]"
        />
        <Grain />
        <div className="relative mx-auto max-w-[88rem] px-6 pt-32 pb-12 sm:px-10 md:pt-40 lg:px-16 lg:pb-20">
          <p className="font-body text-micro font-semibold tracking-[0.24em] text-accent uppercase">The house</p>
          <h1 className="mt-3 max-w-[16ch] font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.025em]">
            Everything Fresh &amp; <span className="text-accent italic">Famous</span> makes.
          </h1>
          <p className="mt-5 max-w-[52ch] font-body text-base leading-relaxed font-light text-background/75 md:text-lg">
            Extrait de parfum for the night, mists for the room and the skin, and hangs for the drive.
            Free shipping across Canada.
          </p>
        </div>
      </section>

      {/* Category bar — stays in reach while browsing */}
      <nav
        aria-label="Shop by category"
        className="sticky top-[var(--header-h,5.75rem)] z-30 border-y border-white/10 bg-foreground/92 backdrop-blur-xl"
      >
        <ul className="mx-auto flex max-w-[88rem] gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:px-8 lg:px-14 [&::-webkit-scrollbar]:hidden">
          {SHOP_CATEGORIES.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="flex min-h-12 items-center px-3 font-body text-micro font-medium tracking-[0.16em] text-background/85 uppercase transition-colors hover:text-accent"
              >
                {c.name}
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <Link
              href="/6es"
              className="flex min-h-12 items-center gap-2 px-3 font-body text-micro font-semibold tracking-[0.16em] text-accent uppercase"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
              Black Friday
            </Link>
          </li>
        </ul>
      </nav>

      <SaleBand imageSrc={unboxSrc} imageAlt="A hand lifting 6ES from its carton" className="border-t-0" />

      {SHOP_CATEGORIES.map((c) => {
        const entries = resolvedEntries(c.id);
        const ed = EDITORIAL[c.id];
        const edSrc = findAsset(ed.image);
        return (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-[calc(var(--header-h,6rem)+4rem)] py-14 md:py-20">
            <div className="mx-auto max-w-[88rem] px-6 sm:px-10 lg:px-16">
              <div className="flex flex-col gap-2 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
                <h2 id={`${c.id}-title`} className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-none font-normal tracking-[-0.02em]">
                  {c.name}
                </h2>
                <p className="max-w-[44ch] font-body text-sm font-light text-background/70 md:text-right md:text-base">{c.line}</p>
              </div>

              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {entries.map((e) => (
                  <li key={e.key}>
                    <ProductCard entry={e} />
                  </li>
                ))}
                {edSrc && (
                  <li className="sm:col-span-2 lg:col-span-1">
                    <Link href={ed.href} className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden bg-ink-2 p-6 md:p-7">
                      <Image
                        src={edSrc}
                        alt={ed.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 30vw"
                        className="object-cover transition-transform duration-[900ms] ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/55 to-transparent" />
                      <div className="relative">
                        <p className="font-body text-micro font-semibold tracking-[0.2em] text-accent uppercase">{ed.kicker}</p>
                        <p className="mt-2 font-display text-[2rem] leading-[1.02]">{ed.title}</p>
                        <p className="mt-2 font-body text-sm font-light text-background/80">{ed.line}</p>
                        <span className="mt-5 inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.14em] text-accent uppercase">
                          {ed.cta}
                          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </section>
        );
      })}

      {/* Retail credibility */}
      {shelf && (
        <section aria-labelledby="walmart-title" className="border-t border-white/10">
          <div className="mx-auto grid max-w-[88rem] items-center gap-10 px-6 py-16 sm:px-10 md:grid-cols-2 md:py-24 lg:px-16">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-2">
              <Image src={shelf} alt="Mr Fresh Air & Body Mist on a Walmart shelf" fill sizes="(max-width: 768px) 92vw, 44vw" className="object-cover" />
            </div>
            <div>
              <p className="font-body text-micro font-semibold tracking-[0.24em] text-accent uppercase">Mr Fresh · Retail</p>
              <h2 id="walmart-title" className="mt-3 max-w-[16ch] font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.98] font-normal">
                On Walmart shelves across the United States.
              </h2>
              <p className="mt-5 max-w-[46ch] font-body text-base leading-relaxed font-light text-background/75">
                The everyday side of Fresh &amp; Famous. Buy it here and we ship to Canada and the US, or pick it up off the shelf.
              </p>
              <Link
                href={PRODUCT_PATHS["retail-can"]}
                className="mt-7 inline-flex min-h-12 items-center gap-2 border border-accent px-6 font-body text-micro font-semibold tracking-[0.14em] text-accent uppercase transition-colors hover:bg-accent hover:text-foreground"
              >
                Shop the mist <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
