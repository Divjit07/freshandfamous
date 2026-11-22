# Fresh & Famous storefront: homepage, navigation, shop, product pages, bag

## Anti-Pattern Verdict
Clean. The Black Friday countdown ends at a real deadline (Mon Nov 30, 11:59 PM ET), the struck $100 is the price 6ES sells at, and no scarcity or live-viewer claims appear anywhere.

## Priority Issues

### Critical (blocks core task completion or violates regulations)

**Nothing can be bought for the first six screens of the homepage**
- **What happens:** On a 1440×900 desktop the first product card sits 5,641 px down, 6.3 screens, behind a pinned five-act brand film. The page is 13.8 screens tall.
- **Why it matters:** Paid traffic lands, sees a story, and has to scroll six screens to find anything with a price and a button. Most never get there.
- **Breaks:** recognition rather than recall; aesthetic and minimalist design (the offer competes with five acts of story).
- **Change:** Open on the offer: product, price, a purchase action and the deadline in the first screen, with the full product range directly below. The brand film follows the products.

### Major (significant friction, potential user harm)

**The catalogue is invisible from the navigation**
- **What happens:** The header lists Shop, 6ES, Mr Fresh, The 416, Famous, Contact. No product names, no prices, no Black Friday entry. "Mr Fresh" jumps to an anchor halfway down a long page. On phones the menu is six words with an empty top third.
- **Why it matters:** A shopper looking for a car air freshener or a body mist has to guess that it lives under "Mr Fresh" and then scroll.
- **Breaks:** match between system and real world (brand names instead of what things are for); recognition rather than recall.
- **Change:** A Shop menu grouped by what the product is for (Fragrance, Air & Body, Car), each item with its photo and price; Black Friday as its own entry; the phone menu leads with the offer and the products.

**Adding to the bag gives two seconds of "Added ✓" and no way forward**
- **What happens:** The button label changes for two seconds. The bag count in the header updates by one digit. Checkout lives on a separate page.
- **Why it matters:** Shoppers can't tell what is in the bag or what it costs, and the step to checkout is invisible from where they are.
- **Breaks:** visibility of system status.
- **Change:** The bag opens beside the page on every add: the lines, savings, total and checkout.

**The sale reads as a footnote**
- **What happens:** Black Friday appears as a 36 px bar, a small price plate under the hero copy, and a band near the bottom of the page.
- **Why it matters:** The offer the ads are paying for is not what the page leads with.
- **Breaks:** aesthetic and minimalist design (hierarchy inverted).
- **Change:** The offer becomes the hero, with a segmented countdown to the real deadline, a mark on every 6ES card and a sale panel on the 6ES page.

**The shop page is one twenty-screen column with a duplicate product**
- **What happens:** A text-only list leads the page and shows "Air & Body Mist" twice (the house mist and the Mr Fresh mist are the same product page). Below it, every scent and island repeats in long grids that the product pages already hold.
- **Why it matters:** Shoppers can't compare products at a glance, and the duplicate looks like two different items.
- **Breaks:** consistency and standards; aesthetic and minimalist design.
- **Change:** A photographic grid grouped by Fragrance, Air & Body and Car, one card per product, with the price and the next action on each card.

**Small text falls below readable contrast**
- **What happens:** 34 text elements on the homepage, 6 on /shop and 8 on /6es measure under 4.5:1. The struck regular price is 3.7:1; the chapter labels on the founder section are 2.2:1.
- **Why it matters:** The regular price, the deadline and the labels that explain the offer are the text that is hardest to read.
- **Breaks:** WCAG 2.2 contrast (1.4.3).
- **Change:** Raise the muted-text floor so every small label clears 4.5:1 on its surface.

### Minor (degraded experience, recoverable)

**Two golds**
- **What happens:** Text and buttons use #D4A43A; glows, grids and gradients use #A16207 at low opacity, which reads brown on black.
- **Why it matters:** The brand rule is one gold; two golds read as muddy and cheaper.
- **Breaks:** consistency and standards.
- **Change:** One gold for every glow, line and fill.

**White tiles and rounded pills break the black system**
- **What happens:** MAG420 sits on white squares in /shop, the Mr Fresh logo sits in a white box, and the "Now at Walmart" badges are rounded pills while every other edge is square.
- **Why it matters:** The page reads as stitched from different sites.
- **Breaks:** consistency and standards.
- **Change:** Photography on the house black, square badges.

## Positive Findings
- The product photography and the Cormorant and Montserrat pairing carry real luxury.
- The sale is honest: a real deadline, a genuine regular price, and prices that revert on their own.
- Checkout validates every line on the server, so a tampered bag can't change what is charged.
- Product pages exist for every line, with the photo following the chosen scent.
