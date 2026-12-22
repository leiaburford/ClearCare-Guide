import { NextResponse } from "next/server";
import { getStripe } from "@/lib/billing";
import { completePaidOrder } from "@/lib/listings";
import { sql } from "@/lib/db";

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
    const orderId = Number(session.metadata?.orderId);
    if (Number.isFinite(orderId)) {
      await completePaidOrder(orderId);
    } else if (session.id) {
      const rows = await sql<{ id: number }>("select id from listing_orders where stripe_session_id = $1", [
        session.id,
      ]);
      if (rows[0]) await completePaidOrder(rows[0].id);
    }
  }

  return NextResponse.json({ received: true });
}
