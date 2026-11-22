import type { Metadata } from "next";
import Stripe from "stripe";
import { Grain } from "@/components/site/grain";
import { OrderConfirmed, type OrderSummary } from "@/components/cart/order-confirmed";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false },
};

/**
 * Stripe redirects here with ?session_id=… after payment. Look the session up
 * so the page can confirm what was actually paid — and so a stray visit to this
 * URL never empties someone's bag.
 */
async function lookUpOrder(sessionId: string | undefined): Promise<OrderSummary> {
  if (!sessionId || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) {
    return { status: "unknown" };
  }
  const key = process.env.STRIPE_SECRET_KEY;
  // Stripe only sends customers here on success; without a key to double-check,
  // trust the redirect.
  if (!key) return { status: "paid" };
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    });
    const paid =
      session.payment_status === "paid" ||
      session.payment_status === "no_payment_required";
    if (!paid) return { status: "pending" };
    const currency = (session.currency ?? "cad").toUpperCase();
    return {
      status: "paid",
      transactionId: session.id,
      value: (session.amount_total ?? 0) / 100,
      currency,
      items: (session.line_items?.data ?? []).map((li) => {
        const product = li.price?.product;
        const meta = product && typeof product === "object" && !("deleted" in product && product.deleted)
          ? (product as Stripe.Product).metadata
          : {};
        const qty = li.quantity ?? 1;
        return {
          item_id: meta.productId || li.description || "item",
          item_name: li.description ?? "Item",
          item_variant: meta.variant || undefined,
          price: li.amount_total / 100 / qty,
          quantity: qty,
        };
      }),
      email: session.customer_details?.email ?? undefined,
      total:
        session.amount_total != null
          ? new Intl.NumberFormat("en-CA", {
              style: "currency",
              currency,
            }).format(session.amount_total / 100)
          : undefined,
    };
  } catch (err) {
    // Network or Stripe hiccup — the customer did land here from Stripe, so
    // treat it as paid but skip the details rather than show an error.
    console.error("Could not verify checkout session:", err);
    return { status: "paid" };
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const { session_id } = await searchParams;
  const order = await lookUpOrder(Array.isArray(session_id) ? session_id[0] : session_id);

  return (
    <div className="relative overflow-hidden bg-foreground text-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_50%_35%,rgba(212,164,58,0.112),transparent_70%)]"
      />
      <Grain />
      <div className="relative">
        <OrderConfirmed order={order} />
      </div>
    </div>
  );
}
