import { NextResponse } from "next/server";
import { getStripe } from "@/lib/billing";
import { completePaidOrder, downgradeCanceledSubscription } from "@/lib/listings";
import { sql } from "@/lib/db";

const DOWNGRADE_STATUSES = new Set(["canceled", "unpaid", "past_due"]);

function stripeId(value: unknown): string | null {
  if (typeof value === "string" && value) return value;
  if (value && typeof value === "object" && "id" in value && typeof value.id === "string") {
    return value.id;
  }
  return null;
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const payload = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.payment_status !== "paid") {
      return NextResponse.json({ received: true });
    }
    const stripeIds = {
      subscriptionId: stripeId(session.subscription),
      customerId: stripeId(session.customer),
    };
    const orderId = Number(session.metadata?.orderId);
    if (Number.isFinite(orderId)) {
      await completePaidOrder(orderId, stripeIds);
    } else if (session.id) {
      const rows = await sql<{ id: number }>("select id from listing_orders where stripe_session_id = $1", [
        session.id,
      ]);
      if (rows[0]) await completePaidOrder(rows[0].id, stripeIds);
    }
  }

  if (event.type === "customer.subscription.deleted" || event.type === "customer.subscription.updated") {
    const subscription = event.data.object;
    const shouldDowngrade =
      event.type === "customer.subscription.deleted" || DOWNGRADE_STATUSES.has(subscription.status);
    if (shouldDowngrade) {
      const orderId = Number(subscription.metadata?.orderId);
      await downgradeCanceledSubscription({
        subscriptionId: subscription.id,
        orderId: Number.isFinite(orderId) ? orderId : null,
      });
    }
  }

  return NextResponse.json({ received: true });
}
