import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { SHOP_CATEGORIES } from "@/lib/shop-entries";
import { resolvedEntries } from "@/lib/shop-entries.server";

/** The whole range, one screen below the offer — every product a tap from the bag. */
export function ShopTheHouse() {
  const entries = resolvedEntries();
  const categoryName = Object.fromEntries(SHOP_CATEGORIES.map((c) => [c.id, c.name]));

  return (
    <section id="shop" aria-labelledby="shop-house-title" className="scroll-mt-24 bg-foreground py-16 text-background md:py-24">
      <div className="mx-auto max-w-[88rem] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-micro font-semibold tracking-[0.24em] text-accent uppercase">The house</p>
            <h2 id="shop-house-title" className="mt-3 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] font-normal tracking-[-0.02em]">
              Shop the house.
            </h2>
          </div>
          <nav aria-label="Shop by category" className="flex flex-wrap items-center gap-2">
            {SHOP_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/shop#${c.id}`}
                className="min-h-11 border border-white/15 px-4 py-3 font-body text-micro font-medium tracking-[0.14em] text-background/85 uppercase transition-colors hover:border-accent hover:text-accent"
              >
                {c.name}
              </Link>
            ))}
            <Link
              href="/shop"
              className="ml-1 inline-flex min-h-11 items-center gap-2 font-body text-micro font-semibold tracking-[0.14em] text-accent uppercase"
            >
              View all <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} />
            </Link>
          </nav>
        </div>
      </div>

      {/* Phones: a swipeable rail. Tablet and up: a grid. */}
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-[88rem] sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-10 sm:pb-0 lg:grid-cols-3 lg:px-16 [&::-webkit-scrollbar]:hidden">
        {entries.map((e, i) => (
          <li key={e.key} className="w-[78vw] max-w-[22rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <ProductCard entry={e} priority={i < 3} categoryLabel={categoryName[e.category]} />
          </li>
        ))}
      </ul>
    </section>
  );
}
