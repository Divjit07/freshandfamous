import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/site/page-intro";
import { ShopSixEsCta } from "@/components/sale/sale-band";

export const metadata: Metadata = {
  title: "Famous — Celebrity Endorsements",
  description:
    "Fresh & Famous in the city. See the faces, events, and moments where Mr Fresh became part of the culture — from Toronto stages to global platforms.",
  alternates: { canonical: "/famous" },
};

const PROMO_IMAGES = Array.from({ length: 20 }, (_, i) => ({
  src: `/celebrity/promo-${i + 1}.jpg`,
  alt: `Mr Fresh celebrity promotional moment ${i + 1}`,
}));

export default function FamousPage() {
  return (
    <div className="bg-foreground text-background">
      <PageIntro
        title={
          <>
            The 6ix is Fresh &amp; Famous.
          </>
        }
        lede="Built in Toronto, validated by the tastemakers who shape the global culture. From youth entrepreneur stages to global recognition — Fresh & Famous moves in every room."
        backgroundSrc="/celebrity/famous-hero-bg.jpg"
        backgroundAlt="6ES luxury perfume bottle on marble"
      />

      {/* Drake / Toronto Endorsement Banner */}
      <section className="relative overflow-hidden border-t border-white/10">

        <div className="relative mx-auto max-w-[88rem] px-5 py-14 md:px-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">

            {/* Left — Stylized Drake Instagram Comment Card */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] font-normal">
                  Certified by the 6ix.
                </h2>
                <p className="mt-6 font-body text-base leading-relaxed font-normal text-background/70 max-w-[50ch]">
                  When you represent the 416, the city notices. Drake — Toronto&apos;s most globally recognised voice — backed the release, confirming that the house is delivering real luxury to the baseline.
                </p>
              </div>

              {/* Real quote pull */}
              <div className="mt-8 border-l-2 border-accent pl-6 max-w-[480px]">
                <blockquote>
                  <p className="font-display text-2xl font-light text-background/90 leading-snug">
                    &ldquo;Hurry up and buy 6ES&hellip;cologniiiiiii&rdquo;
                  </p>
                  <footer className="mt-3 font-body text-xs font-medium text-accent">
                    champagnepapi (Drake), verified on Instagram
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* Right — Actual Drake Instagram Screenshot */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[360px] overflow-hidden rounded-[12px] border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] group">
                {/* Screenshot */}
                <div className="relative w-full bg-white">
                  <Image
                    src="/celebrity/drake-comment.jpg"
                    alt="Drake (champagnepapi) verified Instagram comment: Hurry up and buy 6ES...cologniiiiiii"
                    width={360}
                    height={480}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-[var(--ease-quiet)] group-hover:scale-[1.01]"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Campaign Gallery — All promo images */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-16 md:py-20">
          <div>
            <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] font-normal">
              Seen. Recognised. Remembered.
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed font-normal text-background/70 max-w-[60ch]">
              From award ceremonies and city stages to industry events and youth entrepreneur programs — Mr Fresh has been in every room that matters.
            </p>
          </div>

          <ul className="mt-10 grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {PROMO_IMAGES.map((img, i) => (
              <li key={img.src} className={`relative aspect-[4/5] ${i % 5 === 0 ? "col-span-2 row-span-2" : ""}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={i % 5 === 0 ? "(max-width: 768px) 100vw, 40rem" : "(max-width: 768px) 50vw, 20rem"}
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-16 md:py-20">
          <div className="text-center">
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.02] font-normal">
              Worn by the city&apos;s finest.
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed font-normal text-background/70 max-w-[48ch] mx-auto">
              Fresh &amp; Famous is more than a scent — it&apos;s the signature of everyone who&apos;s been in the room and made it count.
            </p>
            <ShopSixEsCta className="mt-10" />
          </div>
        </div>
      </section>
    </div>
  );
}
