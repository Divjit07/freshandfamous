import Image from "next/image";
import Link from "next/link";
import { findAsset } from "@/lib/assets";

/** Homepage handoff into the Mr Fresh register. */
export function MrFreshBand() {
  const cabin = findAsset("mr-fresh/black-ice-cabin");

  return (
    <section aria-labelledby="mr-fresh-title" className="relative isolate bg-foreground text-background">
      {cabin && (
        <div className="relative aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:-z-10 md:aspect-auto">
          <Image src={cabin} alt="Mr Fresh Black Ice hanging in a car cabin" fill sizes="100vw" className="scale-[1.02] object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-foreground to-transparent md:bg-gradient-to-r md:from-foreground md:via-foreground/70" />
        </div>
      )}
      <div className="mx-auto max-w-[88rem] px-5 pt-6 pb-14 md:flex md:min-h-[36rem] md:flex-col md:justify-center md:px-16 md:py-20">
        <h2 id="mr-fresh-title" className="max-w-[12ch] font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
          Mr Fresh for the ride.
        </h2>
        <p className="mt-5 max-w-[44ch] font-body text-base leading-relaxed text-background/80">
          Car air fresheners for the daily drive and a magnesium Air &amp; Body Mist, now on Walmart shelves across the
          United States.
        </p>
        <Link
          href="/shop#car"
          className="mt-7 inline-flex min-h-12 w-fit items-center border border-accent px-6 font-body text-micro font-semibold text-accent transition-colors hover:bg-accent hover:text-foreground"
        >
          Shop Mr Fresh
        </Link>
      </div>
    </section>
  );
}
