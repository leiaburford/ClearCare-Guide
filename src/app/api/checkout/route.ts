import { NextResponse } from "next/server";
import { getStripe, parsePaidTier, planFor, stripeConfigured } from "@/lib/billing";
import {
  checkoutCookieOptions,
  checkoutCookieValue,
  createCheckoutToken,
  hashCheckoutToken,
} from "@/lib/checkout-token";
import { sql } from "@/lib/db";
import { clip, isEmail, isTrustedBrowserRequest, publicOrigin } from "@/lib/request";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const tier = parsePaidTier(clip(body.tier, 40));
  const communityName = clip(body.communityName, 160);
  const communitySlug = clip(body.communitySlug, 160) || null;
  const contactName = clip(body.contactName, 120);
  const contactEmail = clip(body.contactEmail, 160);
  const contactPhone = clip(body.contactPhone, 40);
  const city = clip(body.city, 80) || null;
  const stateCode = clip(body.stateCode, 2).toUpperCase() || null;

  if (!tier || !communityName || !contactName || !isEmail(contactEmail) || contactPhone.length < 7) {
    return NextResponse.json({ error: "Please complete the listing checkout form." }, { status: 400 });
  }

  const plan = planFor(tier);
  const mode = stripeConfigured() ? "stripe" : "sandbox";
  const checkoutToken = mode === "sandbox" ? createCheckoutToken() : null;
  const inserted = await sql<{ id: number }>(
    `insert into listing_orders (
       community_slug, community_name, contact_name, contact_email, contact_phone,
       city, state_code, tier, amount_cents, status, mode, checkout_token_hash
     ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'pending',$10,$11)
     returning id`,
    [
      communitySlug,
      communityName,
      contactName,
      contactEmail,
      contactPhone,
      city,
      stateCode,
      tier,
      plan.amountCents,
      mode,
      checkoutToken ? hashCheckoutToken(checkoutToken) : null,
    ],
  );
  const orderId = inserted[0].id;
  const origin = publicOrigin(request);

  if (!stripeConfigured()) {
    const response = NextResponse.json({ url: `/for-communities/preview?order=${orderId}` });
    if (checkoutToken) {
      const cookie = checkoutCookieOptions();
      response.cookies.set(cookie.name, checkoutCookieValue(orderId, checkoutToken), cookie);
    }
    return response;
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Checkout is unavailable." }, { status: 503 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: contactEmail,
    success_url: `${origin}/for-communities/success?order=${orderId}`,
    cancel_url: `${origin}/for-communities`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: plan.amountCents,
          recurring: { interval: "month" },
          product_data: {
            name: `ClearCare Guide ${plan.name}`,
            description: `${communityName} · ${plan.summary}`,
          },
        },
      },
    ],
    metadata: {
      orderId: String(orderId),
      tier,
      communitySlug: communitySlug ?? "",
    },
    subscription_data: {
      metadata: {
        orderId: String(orderId),
        tier,
        communitySlug: communitySlug ?? "",
      },
    },
  });

  await sql("update listing_orders set stripe_session_id = $2 where id = $1", [orderId, session.id]);
  if (!session.url) {
    return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 502 });
  }
  return NextResponse.json({ url: session.url });
}
