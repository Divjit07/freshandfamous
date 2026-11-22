## 2026-11-22 · The homepage opens on the offer and the full range; the 6ES brand film follows them
- Decided by: Claude (designer gave full permission; default)
- Why: On a 1440×900 desktop the first product sat 5,641 px (6.3 screens) behind the pinned film; it now sits at 1,136 px (1.3 screens).
- Rejected: Keeping the film first with a sale bar above it (the first screen still sold no product); removing the film (it carries the brand).
- Rests on: docs/evaluation-storefront.md, "Nothing can be bought for the first six screens of the homepage".

## 2026-11-22 · The film's scroll track is 420vh, down from 560vh, scrub unchanged
- Decided by: Claude (default)
- Why: With the products above it the film is a chapter, not the entry; a quarter less scrolling keeps every act legible.
- Rejected: Unpinning it (CLAUDE.md allows one pinned section; the pin is the film's whole effect).
- Rests on: CLAUDE.md, "GSAP: scrub: 1, pin no more than 1–2 sections per page".

## 2026-11-22 · Products are grouped by use: Fragrance, Air & Body, Car
- Decided by: Claude (default)
- Why: Shoppers look for what a product is for; "Mr Fresh" and "6ES" are brand names that hide the catalogue.
- Rejected: Grouping by brand (6ES / Mr Fresh) as the old navigation did.
- Rests on: docs/evaluation-storefront.md, "The catalogue is invisible from the navigation".

## 2026-11-22 · "The 416" is labelled "Our Story" in the navigation; the page and its URL are unchanged
- Decided by: Claude (default)
- Why: The area code is the brand's best story but an insider term as a menu label.
- Rejected: Keeping "The 416" as the label.
- Rests on: PRD.md §2, "The 416".

## 2026-11-22 · Adding to the bag opens a bag drawer
- Decided by: Claude (default)
- Why: Two seconds of "Added ✓" left shoppers without the bag's contents, the savings, or a path to checkout.
- Rejected: A toast (no totals, no checkout); sending shoppers to /cart (leaves the page they were browsing).
- Rests on: docs/evaluation-storefront.md, "Adding to the bag gives two seconds of 'Added ✓'".

## 2026-11-22 · One gold in two strengths: #D4A43A on ink, #A16207 on bone
- Decided by: Claude (default)
- Why: Every glow and line now uses the accent's hue; #D4A43A measures 2.2:1 on bone, so gold text on bone uses the brand gold #A16207 (4.7:1).
- Rejected: Moving the whole site to #A16207 (about 4.1:1 on ink, below 4.5:1 for small text).
- Rests on: CLAUDE.md, "Gold #A16207 is the single accent"; PRD.md §3.

## 2026-11-22 · The countdown stays, counting to the real deadline only
- Decided by: Claude (default)
- Why: The sale genuinely ends Mon Nov 30, 11:59 PM ET and prices revert by themselves; no scarcity or live-viewer claims appear anywhere.
- Rejected: Stock or "people viewing" prompts (fabricated scarcity and social proof).
- Rests on: The Intent anti-pattern catalog, "Urgency & Scarcity Fabrication".

## 2026-11-22 · "Boxed in black" is removed from the site and the ad copy
- Decided by: Claude (default)
- Why: The client's carton photography shows For Him in a black carton and For Her in a white one; "416 foil-stamped on the spine" is true of both.
- Rejected: Keeping the line for For Him only (the ads sell both expressions).
- Rests on: public/the-416/cartons.jpg; PRD.md §2.
