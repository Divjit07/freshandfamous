"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { openCart, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";
import { SALE } from "@/lib/sale";
import { SHOP_CATEGORIES } from "@/lib/shop-entries";
import { cn } from "@/lib/utils";
import { SaleBanner } from "@/components/sale/sale-banner";
import { PriceTag, SaleCountdown } from "@/components/sale/price-tag";
import { usePricing } from "@/components/sale/sale-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import type { CardEntry } from "@/components/product/product-card";

const STORY_NAV = [
  { label: "Our Story", href: "/the-416" },
  { label: "Famous", href: "/famous" },
  { label: "Contact", href: "/contact" },
] as const;

export type HeaderMenu = { entries: CardEntry[]; promoImage: string | null };

export function SiteHeader({ menu }: { menu: HeaderMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { count, hydrated } = useCart();
  const sixEs = usePricing("6es");
  const onSale = Boolean(sixEs?.onSale);
  const pathname = usePathname();
  const shopTrigger = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Publish the header's real height (it loses the sale bar when the sale ends)
  // so sticky bars and anchor offsets dock exactly beneath it.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A route change closes every menu.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setShopOpen(false);
  }

  useEffect(() => {
    const root = document.documentElement;
    if (!menuOpen) return;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !shopOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (shopOpen) shopTrigger.current?.focus();
      setMenuOpen(false);
      setShopOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, shopOpen]);

  const holdShop = () => {
    clearTimeout(closeTimer.current);
    hoverOpenedAt.current = Date.now();
    setShopOpen(true);
  };
  // Hover opens the menu; the click that usually follows a hover (or a tap's
  // synthetic hover) must keep it open, not toggle it shut. A later click, or
  // a keyboard press with no hover, toggles as normal.
  const clickShop = () => {
    if (Date.now() - hoverOpenedAt.current < 600) {
      setShopOpen(true);
      return;
    }
    setShopOpen((v) => !v);
  };
  const releaseShop = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setShopOpen(false), 160);
  };

  const solid = scrolled || menuOpen || shopOpen;
  const byCategory = SHOP_CATEGORIES.map((c) => ({
    ...c,
    entries: menu.entries.filter((e) => e.category === c.id),
  }));

  return (
    <>
      <header
        ref={headerRef}
        onPointerLeave={releaseShop}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-quiet)]",
          solid ? "border-b border-white/10 bg-foreground/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
        )}
      >
        <SaleBanner />
        <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-6 px-5 md:h-16 md:px-10">
          <Link
            href="/"
            className="font-body text-xs font-bold tracking-[0.25em] text-background uppercase transition-opacity duration-300 hover:opacity-75 md:text-sm"
          >
            Fresh &amp; Famous
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li>
                <Link
                  href="/6es"
                  className={cn(
                    "flex min-h-11 items-center gap-2 px-3 font-body text-micro font-semibold tracking-[0.16em] uppercase transition-colors",
                    onSale ? "text-accent hover:text-background" : "text-background/85 hover:text-background",
                  )}
                >
                  {onSale && <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />}
                  {onSale ? SALE.name : "6ES"}
                </Link>
              </li>
              <li onPointerEnter={holdShop}>
                <button
                  ref={shopTrigger}
                  type="button"
                  aria-expanded={shopOpen}
                  aria-controls="shop-menu"
                  onClick={clickShop}
                  className="flex min-h-11 items-center gap-1.5 px-3 font-body text-micro font-medium tracking-[0.16em] text-background/85 uppercase transition-colors hover:text-background aria-expanded:text-background"
                >
                  Shop
                  <ChevronDown aria-hidden="true" size={14} strokeWidth={1.5} className={cn("transition-transform duration-300", shopOpen && "rotate-180")} />
                </button>
              </li>
              {STORY_NAV.map((item) => (
                <li key={item.href} onPointerEnter={releaseShop}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex min-h-11 items-center px-3 font-body text-micro font-medium tracking-[0.16em] text-background/85 uppercase transition-colors hover:text-background aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openCart}
              aria-label={hydrated && count > 0 ? `Open bag, ${count} item${count === 1 ? "" : "s"}` : "Open bag"}
              className="relative flex h-11 w-11 items-center justify-center text-background/85 transition-colors duration-300 hover:text-accent"
            >
              <BagIcon />
              {hydrated && count > 0 && (
                <span className="absolute top-1.5 right-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center bg-accent px-1 font-body text-[0.625rem] font-bold text-foreground tabular-nums">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative z-[60] flex h-11 w-11 items-center justify-center text-background/85 transition-colors duration-300 hover:text-accent lg:hidden"
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        {/* Desktop shop menu */}
        <div
          id="shop-menu"
          onPointerEnter={holdShop}
          inert={!shopOpen}
          className={cn(
            "absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-[opacity,transform] duration-300 ease-[var(--ease-quiet)] lg:block",
            shopOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
          )}
        >
          <div className="mx-auto grid max-w-[90rem] grid-cols-[1fr_1fr_1fr_1.2fr] gap-10 px-10 py-10">
            {byCategory.map((c) => (
              <div key={c.id}>
                <Link
                  href={`/shop#${c.id}`}
                  onClick={() => setShopOpen(false)}
                  className="font-body text-micro font-semibold tracking-[0.2em] text-accent uppercase hover:text-background"
                >
                  {c.name}
                </Link>
                <p className="mt-2 max-w-[26ch] font-body text-sm font-light text-background/65">{c.line}</p>
                <ul className="mt-5 flex flex-col gap-1">
                  {c.entries.map((e) => (
                    <li key={e.key}>
                      <MenuProduct entry={e} onNavigate={() => setShopOpen(false)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <MenuPromo image={menu.promoImage} onNavigate={() => setShopOpen(false)} />
          </div>
          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-[90rem] items-center justify-between px-10 py-4 font-body text-micro tracking-[0.14em] text-background/70 uppercase">
              <span>Free shipping across Canada · Secure checkout by Stripe · 30-day returns</span>
              <Link href="/shop" onClick={() => setShopOpen(false)} className="inline-flex items-center gap-2 font-semibold text-accent hover:text-background">
                Shop everything <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Phone and tablet menu */}
      <div
        id="mobile-nav"
        inert={!menuOpen}
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-foreground transition-opacity duration-300 ease-[var(--ease-quiet)] lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav aria-label="Primary mobile" className="mx-auto flex min-h-full max-w-xl flex-col px-5 pt-28 pb-10 sm:px-8">
          <MobilePromo image={menu.promoImage} />

          {byCategory.map((c) => (
            <section key={c.id} className="mt-8" aria-labelledby={`m-${c.id}`}>
              <h2 id={`m-${c.id}`} className="font-body text-micro font-semibold tracking-[0.2em] text-accent uppercase">
                {c.name}
              </h2>
              <ul className="mt-3 flex flex-col">
                {c.entries.map((e) => (
                  <li key={e.key} className="border-b border-white/10">
                    <MenuProduct entry={e} large />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <Link
            href="/shop"
            className="mt-6 flex min-h-12 items-center justify-center border border-white/20 font-body text-micro font-semibold tracking-[0.16em] text-background uppercase"
          >
            Shop everything
          </Link>

          <ul className="mt-10 flex flex-col border-t border-white/10">
            {STORY_NAV.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                <Link href={item.href} className="flex min-h-14 items-center justify-between font-display text-2xl text-background/90">
                  {item.label}
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={1.25} className="text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-10 font-body text-micro leading-relaxed text-background/60">
            Free shipping across Canada · Secure checkout by Stripe · 30-day returns on unopened product
          </p>
        </nav>
      </div>

      <CartDrawer />
    </>
  );
}

function MenuProduct({ entry, large = false, onNavigate }: { entry: CardEntry; large?: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={entry.href}
      onClick={onNavigate}
      className={cn("group flex items-center gap-4 transition-colors", large ? "min-h-[4.75rem] py-2.5" : "-mx-2 p-2 hover:bg-white/[0.04]")}
    >
      <span className={cn("relative shrink-0 overflow-hidden bg-foreground", large ? "h-16 w-[3.25rem]" : "h-14 w-[2.85rem]")}>
        {entry.image && (
          <Image
            src={entry.image}
            alt=""
            fill
            sizes="64px"
            style={entry.imagePosition ? { objectPosition: entry.imagePosition } : undefined}
            className="object-cover"
          />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn("leading-tight text-background transition-colors group-hover:text-accent", large ? "font-display text-xl" : "font-display text-lg")}>
          {entry.name}
        </span>
        <span className="mt-0.5 truncate font-body text-xs text-background/60">{entry.detail}</span>
      </span>
      <PriceTag productId={entry.productId} className="shrink-0 [&_span]:text-base" />
    </Link>
  );
}

function MenuPromo({ image, onNavigate }: { image: string | null; onNavigate: () => void }) {
  const sixEs = usePricing("6es");
  const onSale = Boolean(sixEs?.onSale);
  return (
    <Link href="/6es" onClick={onNavigate} className="group relative flex min-h-[19rem] flex-col justify-end overflow-hidden bg-foreground p-6">
      {image && (
        <Image src={image} alt="" fill sizes="420px" className="object-cover [object-position:72%_50%] transition-transform duration-700 group-hover:scale-[1.03]" />
      )}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-transparent" />
      <div className="relative">
        <p className="font-body text-micro font-semibold tracking-[0.2em] text-accent uppercase">{onSale ? SALE.name : "The signature"}</p>
        <p className="mt-2 font-display text-3xl leading-tight">6ES™ Extrait de Parfum</p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <PriceTag productId="6es" />
          <span className="inline-flex items-center gap-2 font-body text-micro font-semibold tracking-[0.14em] text-accent uppercase">
            Shop now <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function MobilePromo({ image }: { image: string | null }) {
  const sixEs = usePricing("6es");
  if (!sixEs?.onSale || sixEs.was === undefined) return null;
  return (
    <Link href="/6es" className="relative flex min-h-[11rem] overflow-hidden border border-accent/40 bg-ink-2">
      {image && (
        <span className="relative w-[38%] shrink-0">
          <Image src={image} alt="" fill sizes="160px" className="object-cover [object-position:72%_45%]" />
        </span>
      )}
      <span className="flex flex-1 flex-col justify-center gap-1.5 p-4">
        <span className="font-body text-[0.6875rem] font-semibold tracking-[0.2em] text-accent uppercase">{SALE.name}</span>
        <span className="font-display text-2xl leading-tight">6ES™ Extrait</span>
        <span className="flex items-baseline gap-2">
          <span className="font-display text-3xl leading-none">{formatPrice(sixEs.price)}</span>
          <s className="font-body text-sm text-background/60 decoration-background/60">
            <span className="sr-only">Regular price </span>
            {formatPrice(sixEs.was)}
          </s>
        </span>
        <SaleCountdown compact className="font-body text-xs tracking-[0.1em] text-background/70 uppercase" />
      </span>
    </Link>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="square" aria-hidden="true">
      <path d="M3 5.25h12l-1 10.5H4L3 5.25Z" />
      <path d="M6.5 7.5v-3a2.5 2.5 0 0 1 5 0v3" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="square" aria-hidden="true">
      <path d="M2 6h14" className="origin-center transition-transform duration-300 ease-[var(--ease-quiet)]" style={open ? { transform: "translateY(3px) rotate(45deg)" } : undefined} />
      <path d="M2 12h14" className="origin-center transition-transform duration-300 ease-[var(--ease-quiet)]" style={open ? { transform: "translateY(-3px) rotate(-45deg)" } : undefined} />
    </svg>
  );
}
