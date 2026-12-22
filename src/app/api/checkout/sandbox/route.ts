import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { stripeConfigured } from "@/lib/billing";
import { CHECKOUT_COOKIE, parseCheckoutCookie } from "@/lib/checkout-token";
import { recordSandboxUpgradeRequest } from "@/lib/listings";
import { isTrustedBrowserRequest } from "@/lib/request";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  if (stripeConfigured()) {
    return NextResponse.json({ error: "Sandbox checkout is disabled while Stripe is configured." }, { status: 400 });
  }

  const form = await request.formData();
  const orderId = Number(form.get("orderId"));
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return NextResponse.json({ error: "Missing order." }, { status: 400 });
  }

  const jar = await cookies();
  const parsed = parseCheckoutCookie(jar.get(CHECKOUT_COOKIE)?.value);
  if (!parsed || parsed.orderId !== orderId) {
    return NextResponse.json({ error: "This preview order cannot be completed from this browser." }, { status: 403 });
  }

  const order = await recordSandboxUpgradeRequest(orderId, parsed.token);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  return new NextResponse(null, {
    status: 303,
    headers: { Location: "/for-communities/success" },
  });
}
