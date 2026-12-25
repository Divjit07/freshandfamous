import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { resolvedEntries } from "@/lib/shop-entries.server";

/** The whole range on one screen: the two perfumes large, everything else beneath. */
export function ShopTheHouse() {
  const entries = resolvedEntries();

  return (
    <section id="shop" aria-labelledby="shop-house-title" className="scroll-mt-24 bg-foreground py-14 text-background md:py-20">
      <div className="mx-auto max-w-[88rem] px-5 md:px-16">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="shop-house-title" className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.02em]">
            Shop the house.
          </h2>
          <Link href="/shop" className="inline-flex min-h-11 shrink-0 items-center font-body text-micro font-medium text-accent underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {entries.map((e) => {
            const wide = e.category === "fragrance";
            return (
              <li key={e.key} className={wide ? "col-span-2" : undefined}>
                <ProductCard
                  entry={e}
                  wide={wide}
                  sizes={wide ? "(max-width: 1024px) 100vw, 42rem" : "(max-width: 1024px) 50vw, 20rem"}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
