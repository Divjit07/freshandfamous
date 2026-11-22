import type { Metadata } from "next";
import Image from "next/image";
import { Grain } from "@/components/site/grain";
import { Reveal } from "@/components/ui/reveal";
import { SixEsShowcase } from "@/components/product/six-es-showcase";
import { findAsset } from "@/lib/assets";
import { ProductJsonLd } from "@/components/seo/product-json-ld";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "6ES™ Extrait de Parfum for Him & Her, 50 ml",
  description:
    "6ES™ long-lasting extrait de parfum from Toronto. For Him: pineapple, vanilla, sandalwood. For Her: raspberry, mango, cashmere. 50 ml, free shipping in Canada.",
  alternates: { canonical: "/6es" },
};

export default function SixEsPage() {
  const images = {
    "For Her": findAsset("products/6es-for-her"),
    "For Him": findAsset("products/6es-for-him"),
  };
  const floatSrc = findAsset("products/6es");
  const unboxSrc = findAsset("products/6es-unboxing");
  const detailSrc = findAsset("products/6es-detail");

  const gallery = [
    {
      src: floatSrc,
      alt: "6ES For Her and For Him — floating studio portrait",
      caption: "Two expressions",
      span: "md:col-span-2",
      aspect: "aspect-[16/10]",
    },
    {
      src: unboxSrc,
      alt: "Unboxing 6ES For Him from the black carton",
      caption: "The reveal",
      span: "",
      aspect: "aspect-[4/5]",
    },
    {
      src: detailSrc,
      alt: "Close-up of the gold atomizer on 6ES",
      caption: "The finish",
      span: "",
      aspect: "aspect-[4/5]",
    },
  ].filter((g) => g.src);

  return (
    <div className="bg-foreground text-background">
      <ProductJsonLd
        productId="6es"
        name="6ES™ Extrait de Parfum"
        description="A long-lasting extrait de parfum from Toronto in two expressions, For Him and For Her. 50 ml / 1.7 fl oz."
        path="/6es"
        images={[images["For Her"], images["For Him"], floatSrc, unboxSrc].filter((x): x is string => Boolean(x))}
        brand="Fresh & Famous"
        category="Health & Beauty > Personal Care > Cosmetics > Perfume & Cologne"
        variants={["For Her", "For Him"]}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: "6ES™ Extrait de Parfum", path: "/6es" },
        ])}
      />
      {/* Product — variant-linked visual + buy controls */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_55%_at_28%_45%,rgba(212,164,58,0.14),transparent_68%)]"
        />
        <Grain />
        <div className="relative mx-auto max-w-[88rem] px-8 pt-36 pb-24 md:px-16 md:pt-44 md:pb-32">
          <SixEsShowcase images={images} />
        </div>
      </section>

      {/* Editorial gallery — floating duo, unboxing, atomizer detail */}
      {gallery.length > 0 && (
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-[88rem] px-8 py-24 md:px-16 md:py-32">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 rule-gold" />
                <span className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">
                  The Object
                </span>
              </div>
              <h2 className="mt-6 max-w-[18ch] text-balance font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-normal">
                Photographed like it costs more — because it should.
              </h2>
            </Reveal>

            <Reveal
              stagger
              as="ul"
              className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5"
            >
              {gallery.map((g) => (
                <li
                  key={g.caption}
                  className={`group relative overflow-hidden ${g.span}`}
                >
                  <div className={`relative w-full overflow-hidden ${g.aspect}`}>
                    <Image
                      src={g.src!}
                      alt={g.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-quiet)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border border-white/10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-5 left-5 font-body text-micro font-medium tracking-luxe text-background/80 uppercase">
                      {g.caption}
                    </span>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
