import { NextResponse } from "next/server";
import { completeOrder } from "@/lib/listings";
import { isTrustedBrowserRequest } from "@/lib/request";
import { stripeConfigured } from "@/lib/billing";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  if (stripeConfigured()) {
    return NextResponse.json({ error: "Sandbox checkout is disabled while Stripe is configured." }, { status: 400 });
  }

  const form = await request.formData();
  const orderId = Number(form.get("orderId"));
  if (!Number.isFinite(orderId)) {
    return NextResponse.json({ error: "Missing order." }, { status: 400 });
  }
  const order = await completeOrder(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return new NextResponse(null, {
    status: 303,
    headers: { Location: "/for-communities/success" },
  });
}
