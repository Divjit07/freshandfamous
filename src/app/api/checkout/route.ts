import Stripe from "stripe";
import { pricingFor, sellableById } from "@/lib/catalog";
import { SALE, isSaleLive } from "@/lib/sale";

export const runtime = "nodejs";

type IncomingItem = { productId?: string; variant?: string; qty?: number };

// The storefront is served on more than one domain, and the cart lives in each
// domain's own localStorage. Stripe must send the customer back to the domain
// they shopped on — otherwise a cancelled checkout lands on an empty cart.
const STOREFRONT_HOSTS = new Set([
  "freshandfamous.com",
  "www.freshandfamous.com",
  "mrfreshglobal.com",
  "www.mrfreshglobal.com",
  "freshandfamous.ca",
  "www.freshandfamous.ca",
]);

function resolveOrigin(req: Request): string {
  const requestOrigin = req.headers.get("origin") ?? new URL(req.url).origin;
  try {
    const { host, protocol } = new URL(requestOrigin);
    if (protocol === "https:" && STOREFRONT_HOSTS.has(host)) return requestOrigin;
  } catch {
    // Unparseable Origin header — fall through to the configured site.
  }
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  return requestOrigin;
}

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    // Logged for Vercel; the customer gets a calm, non-technical message.
    console.error("Checkout requested but STRIPE_SECRET_KEY is not set.");
    return Response.json(
      { error: "Checkout is briefly unavailable. Please try again shortly." },
      { status: 503 },
    );
  }

  let body: { items?: IncomingItem[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Malformed request." }, { status: 400 });
  }

  const incoming = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  if (incoming.length === 0) {
    return Response.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // One clock reading for the whole order, so a cart can't straddle the end
  // of the sale with half its lines discounted.
  const saleLive = isSaleLive();
  let saleApplied = false;

  // Never trust client prices — rebuild every line from the server catalog.
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const raw of incoming) {
    const productId = String(raw.productId ?? "");
    const product = sellableById(productId);
    const pricing = pricingFor(productId, saleLive);
    const variant = String(raw.variant ?? "").trim();
    const qty = Math.max(1, Math.min(99, Math.floor(Number(raw.qty) || 1)));

    if (!product || !pricing) {
      return Response.json(
        { error: "An item in your cart is no longer available. Remove it to continue." },
        { status: 400 },
      );
    }
    if (variant && !product.variants.includes(variant)) {
      return Response.json(
        { error: `${product.name} — ${variant} is no longer available. Remove it to continue.` },
        { status: 400 },
      );
    }
    if (pricing.onSale) saleApplied = true;

    line_items.push({
      quantity: qty,
      price_data: {
        currency: "cad",
        unit_amount: Math.round(pricing.price * 100),
        product_data: {
          name: variant ? `${product.name} — ${variant}` : product.name,
          metadata: { productId: product.id, variant },
        },
      },
    });
  }

  const origin = resolveOrigin(req);
  const stripe = new Stripe(key);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${origin}/cart/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      shipping_address_collection: { allowed_countries: ["CA", "US"] },
      allow_promotion_codes: true,
      metadata: saleApplied ? { sale: SALE.id } : undefined,
      ...(saleApplied
        ? {
            custom_text: {
              submit: { message: `${SALE.name} pricing applied to your order.` },
            },
          }
        : {}),
      // Turn on once Stripe Tax is configured for the account:
      // automatic_tax: { enabled: true },
    });
    if (!session.url) throw new Error("Stripe returned a session without a URL.");
    return Response.json({ url: session.url });
  } catch (err) {
    // Log the real reason for Vercel logs; keep Stripe internals off the page.
    console.error("Stripe checkout failed:", err);
    return Response.json(
      { error: "We couldn't start checkout. Please try again in a moment." },
      { status: 500 },
    );
  }
}
