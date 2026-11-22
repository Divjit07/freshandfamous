import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Grain } from "@/components/site/grain";
import { Reveal } from "@/components/ui/reveal";
import { ProductShowcase } from "@/components/product/product-showcase";
import { ProductJsonLd } from "@/components/seo/product-json-ld";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { PriceTag } from "@/components/sale/price-tag";
import { findAsset } from "@/lib/assets";
import { PRODUCT_PATHS, lines, sellableById } from "@/lib/catalog";
import { productPageBySlug, productPages, type ProductPage } from "@/lib/product-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map((p) => ({ slug: p.slug }));
}

function firstAsset(candidates: string[]): string | null {
  for (const c of candidates) {
    const found = findAsset(c);
    if (found) return found;
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = productPageBySlug(slug);
  if (!page) return {};
  const hero = firstAsset(page.variants[0].images);
  const path = `/shop/${page.slug}`;
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${page.h1} | Fresh & Famous`,
      description: page.metaDescription,
      url: path,
      ...(hero ? { images: [{ url: hero.split("?")[0] }] } : {}),
    },
  };
}

/** Other products to cross-link — internal links help shoppers and crawlers. */
function related(current: ProductPage) {
  const sixEs = lines.find((l) => l.id === "6es")!;
  return [
    { productId: "6es", name: sixEs.name, tagline: sixEs.tagline, href: PRODUCT_PATHS["6es"], image: "products/6es" },
    ...productPages
      .filter((p) => p.slug !== current.slug)
      .map((p) => ({
        productId: p.productId,
        name: p.h1,
        tagline: p.tagline,
        href: `/shop/${p.slug}`,
        image: p.variants[0].images[0],
      })),
  ];
}

export default async function ProductPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = productPageBySlug(slug);
  if (!page) notFound();

  const path = `/shop/${page.slug}`;
  const sellable = sellableById(page.productId)!;
  const images = Object.fromEntries(page.variants.map((v) => [v.slug, firstAsset(v.images)]));
  const gallery = page.gallery
    .map((g) => ({ ...g, src: findAsset(g.image) }))
    .filter((g): g is typeof g & { src: string } => Boolean(g.src));
  const allImages = [
    ...Object.values(images).filter((x): x is string => Boolean(x)),
    ...gallery.map((g) => g.src),
  ].slice(0, 10);
  const others = related(page).map((r) => ({ ...r, src: findAsset(r.image) }));

  return (
    <div className="bg-foreground text-background">
      <ProductJsonLd
        productId={page.productId}
        name={page.h1}
        description={page.metaDescription}
        path={path}
        images={allImages}
        brand={page.brand}
        category={page.googleCategory}
        variants={page.variants.map((v) => v.name)}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: page.h1, path },
        ])}
      />

      {/* Product — photograph, price, variant, buy */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_55%_at_28%_45%,rgba(212,164,58,0.112),transparent_68%)]"
        />
        <Grain />
        <div className="relative mx-auto max-w-[88rem] px-8 pt-36 pb-24 md:px-16 md:pt-44 md:pb-28">
          <ProductShowcase
            images={images}
            product={{
              productId: page.productId,
              name: sellable.name,
              brand: page.brand,
              h1: page.h1,
              eyebrow: page.eyebrow,
              tagline: page.tagline,
              intro: page.intro,
              unit: page.unit,
              href: path,
              variantLabel: page.variantLabel,
              variants: page.variants.map(({ name, slug, note }) => ({ name, slug, note })),
              fit: page.fit,
              frame: page.frame,
            }}
          />
        </div>
      </section>

      {/* Details, shipping and returns */}
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-8 py-20 md:px-16 md:py-28 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] font-normal">
              The details
            </h2>
            <dl className="mt-8 border-t border-white/10">
              {[...page.details, [page.variantLabel === "Island" ? "Islands available" : "Scents available", page.variants.map((v) => v.name).join(", ")] as [string, string]].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-white/10 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-body text-eyebrow font-medium tracking-luxe text-accent uppercase">{k}</dt>
                  <dd className="font-body text-base font-light text-background/75">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] font-normal">
              Shipping &amp; returns
            </h2>
            <div className="mt-8 flex max-w-[52ch] flex-col gap-4 font-body text-base leading-relaxed font-light text-background/70">
              <p>
                Complimentary shipping on every order across Canada. Orders leave
                the studio within two business days and travel tracked. We also
                ship to the United States.
              </p>
              <p>Unopened product may be returned within thirty days for a full refund.</p>
              <p className="flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/policies/shipping" className="border-b border-white/20 pb-0.5 transition-colors hover:border-accent hover:text-accent">Shipping policy</Link>
                <Link href="/policies/returns" className="border-b border-white/20 pb-0.5 transition-colors hover:border-accent hover:text-accent">Returns policy</Link>
                <Link href="/contact" className="border-b border-white/20 pb-0.5 transition-colors hover:border-accent hover:text-accent">Ask the house</Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-[88rem] px-8 py-20 md:px-16 md:py-28">
            <Reveal stagger as="ul" className={`grid gap-4 md:gap-5 ${gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
              {gallery.map((g) => (
                <li key={g.image} className="relative aspect-[4/5] overflow-hidden rounded-[2px] md:aspect-[16/11]">
                  <Image src={g.src} alt={g.alt} fill quality={95} sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 border border-white/10" />
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* More from the house */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[88rem] px-8 py-20 md:px-16 md:py-28">
          <Reveal>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] font-normal">
              More from the house
            </h2>
          </Reveal>
          <Reveal stagger as="ul" className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {others.map((o) => (
              <li key={o.href}>
                <Link href={o.href} className="group flex h-full flex-col border border-white/10 transition-colors duration-500 hover:border-accent/50">
                  <div className="relative aspect-square overflow-hidden border-b border-white/10 bg-ink-2">
                    {o.src && (
                      <Image src={o.src} alt="" fill sizes="(max-width: 768px) 45vw, 22vw" className="object-cover transition-transform duration-700 ease-[var(--ease-quiet)] group-hover:scale-[1.04]" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
                    <h3 className="font-display text-lg leading-tight transition-colors duration-500 group-hover:text-accent md:text-xl">{o.name}</h3>
                    <p className="font-body text-sm font-light text-background/55 italic">{o.tagline}</p>
                    <div className="mt-auto pt-3"><PriceTag productId={o.productId} /></div>
                  </div>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
