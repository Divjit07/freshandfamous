# Fresh & Famous — Black Friday 2026, SEO & Google Ads hand-off

**Offer:** 6ES™ Extrait de Parfum (For Him / For Her, 50 ml) **$100 → $75 CAD**.
**Runs:** Sat Nov 21 – **Mon Nov 30, 11:59 PM ET**. The site and Stripe checkout revert to $100 on their own at that moment.
**Site:** https://freshandfamous.com (canonical). `www.` and `mrfreshglobal.com` serve the same store.

The $100 comparison price is the price 6ES sells at today, so the "was" claim holds up under Canada's rules on regular-price claims. Keep all ad copy to the same numbers.

---

## 1. Creatives in this folder

| Folder | What | Use |
|---|---|---|
| `google-ads/display-banners/` | 970×250, 728×90, 300×250, 336×280, 300×600, 160×600, 320×100, 320×50 — all under 150 KB | Display campaign → **uploaded image ads** |
| `google-ads/responsive-and-pmax-images/` | 1200×628, 1200×1200, 960×1200 in four scenes (beam, pair, cartons, gift). No text on them, as Google asks | **Performance Max** and **responsive display** image assets |
| `google-ads/logos/` | 1200×1200 and 1200×300 on house black | Logo assets |
| `google-ads/ad-copy.json` | Headlines, descriptions, sitelinks, callouts, promotion, keyword ideas — all within Google's character limits | Search, PMax, responsive display |
| `social/` | Instagram 1080×1080, 1080×1350, Story 1080×1920 | Organic social / Meta |
| `site/og-1200x630.jpg` | Link-preview card (already live on the site during the sale as `/og-black-friday.jpg`) | — |

All imagery is real product photography; the 6ES label is never redrawn.
To change the price or dates and re-render everything: edit `COPY` in `source/creatives.html`, then
`npm i --no-save playwright-core && node marketing/black-friday-2026/source/render.mjs`.

## 2. Ad copy (from `google-ads/ad-copy.json`)

**Final URL:** https://freshandfamous.com/6es · **Business name:** Fresh & Famous

**Headlines (≤30):** 6ES Extrait de Parfum $75 · Black Friday: 6ES Now $75 · Was $100, Now $75 · Save $25 on 6ES Perfume · Ends Cyber Monday, Nov 30 · Luxury Perfume From Toronto · For Him & For Her, 50 ml · Long-Lasting Extrait Perfume · Free Shipping Across Canada · Boxed and Ready to Gift · The Richest Pour We Make · Made in Toronto · Born to Stand Out · Shop Fresh & Famous · Secure Checkout by Stripe

**Long headlines (≤90):**
- Black Friday at Fresh & Famous: 6ES Extrait de Parfum, $100 now $75 until Nov 30
- 6ES Extrait de Parfum for Him and Her, made in Toronto. $75 through Cyber Monday
- A long-lasting luxury perfume from Toronto, now $75 for Black Friday

**Descriptions (≤90):**
- 6ES Extrait de Parfum, For Him and For Her. $100 now $75 until Mon, Nov 30.
- Long-lasting extrait from Toronto, boxed and ready to gift. Free shipping in Canada.
- Save $25 on every bottle of 6ES this Black Friday. Ends Mon, Nov 30, 11:59 PM ET.
- Shop 6ES, Mr Fresh car air fresheners and magnesium body mist. Secure Stripe checkout.

**Short description (≤60):** 6ES Extrait de Parfum, $75 until Nov 30. Free shipping.

**Sitelinks, callouts, structured snippet, promotion asset and keyword ideas:** see `ad-copy.json`.
Suggested **negative keywords** — the brand has a barbershop history the client does not want to advertise: barber, barbershop, haircut, salon, spa, jobs, wholesale, dupe, free sample.

## 3. What the site now gives SEO and Ads

- **Product pages with their own URLs** (previously only 6ES had one):
  `/6es` · `/shop/mag420-magnesium-air-freshener` · `/shop/mr-fresh-car-air-freshener` · `/shop/caribbean-island-car-air-fresheners` · `/shop/mr-fresh-air-body-mist`
- **Structured data:** Organization + WebSite on every page; Product (price, sale price with strike-through and `priceValidUntil`, free shipping to CA/US, 30-day returns) and BreadcrumbList on every product page. The Product price follows the live sale clock, so it never shows $75 after the sale.
- **Unique titles and meta descriptions** (all ≤160 characters), canonical URLs on every page, `lang="en-CA"`.
- **Sitemap with images:** https://freshandfamous.com/sitemap.xml · **robots.txt** points to it and keeps `/api/` and `/cart` out of the index.
- **Google Merchant Center feed:** https://freshandfamous.com/feeds/google-merchant.xml — 30 items (one per scent / island / expression), grouped by product, with `sale_price` and `sale_price_effective_date` so Google turns the discount on and off itself.
- **GA4 ecommerce + Google Ads conversion tracking:** `view_item`, `add_to_cart`, `begin_checkout`, and `purchase` (real order value from Stripe, once per order) plus a Google Ads purchase conversion.

## 4. Setup the agency / client needs to do

Set these in **Vercel → Project → Settings → Environment Variables (Production)**, then redeploy:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 → Admin → Data streams → Web → Measurement ID (`G-…`) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google Ads → Tools → Data manager → Google tag (`AW-…`) |
| `NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL` | Google Ads → Goals → Conversions → create **Purchase** (website, "Use Google tag", value: use transaction-specific values) → the label after the `/` in `send_to` |
| `GOOGLE_SITE_VERIFICATION` | Search Console → add property `https://freshandfamous.com` → HTML tag → the `content` value |

Then:
1. **Search Console:** verify, submit `sitemap.xml`, request indexing of `/6es` and the four product pages.
2. **Merchant Center:** add the feed URL as a scheduled fetch (daily), link Merchant Center to Google Ads, then run Performance Max with the assets above.
3. **Check tracking:** with Tag Assistant open, add to cart and check out once in Stripe **test mode** (card 4242 4242 4242 4242) to see `purchase` and the conversion fire.

## 5. Known gaps (not code — decisions or data the client holds)

- **GTIN / UPC barcodes.** The Walmart-listed Mr Fresh products have them. Adding them to the feed improves Shopping reach; the feed currently says `identifier_exists: no`.
- **Sales tax.** Stripe Tax is off, so HST/GST is not being collected. The accountant should decide before scaling ad spend.
- **Contact & newsletter email.** No Resend key is set, so the forms now point customers to the concierge email rather than silently dropping messages.
- **Cookie consent.** Fine for most of Canada with the updated privacy policy; if ads will target Quebec (Law 25) or the EU, add a consent banner with Google Consent Mode.
- **Social profiles.** Send the Instagram / TikTok URLs to add to the Organization data (`sameAs`).
- **MAG420 photos** are 566 px; higher-resolution shots will look better in Shopping ads. They're also labelled "Air & Body Mist" on the bottle — worth confirming with the client how MAG420 and the mist relate.
- **freshandfamous.ca** doesn't resolve (no DNS records at Google Domains). Point it to Vercel so it redirects to the .com.
- **After the sale:** redeploy once on Dec 1 so the link-preview card returns to the evergreen image. Prices, structured data and the feed already revert by themselves.
