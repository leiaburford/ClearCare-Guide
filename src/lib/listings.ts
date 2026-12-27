import { sql } from "@/lib/db";
import { checkoutTokenMatches } from "@/lib/checkout-token";
import type { PaidTier } from "@/lib/types";

const TIER_RANK: Record<string, number> = { none: 0, verified: 1, featured: 2, sponsor: 3 };

function higherTier(current: string, next: PaidTier): PaidTier {
  return (TIER_RANK[next] ?? 0) >= (TIER_RANK[current] ?? 0) ? next : (current as PaidTier);
}

export async function applyTier(slug: string | null, communityName: string, tier: PaidTier) {
  const rows = slug
    ? await sql<{ slug: string; tier: string }>("select slug, tier from communities where slug = $1", [slug])
    : await sql<{ slug: string; tier: string }>("select slug, tier from communities where lower(name) = lower($1)", [
        communityName,
      ]);
  const current = rows[0];
  if (!current) return;
  const nextTier = higherTier(current.tier, tier);
  await sql(
    `update communities
     set tier = $2,
         verified = true,
         featured = $3,
         sponsor = $4,
         updated_at = now()
     where slug = $1`,
    [current.slug, nextTier, nextTier === "featured" || nextTier === "sponsor", nextTier === "sponsor"],
  );
}

type ListingOrder = {
  id: number;
  community_slug: string | null;
  community_name: string;
  tier: string;
  status: string;
  mode: string;
  checkout_token_hash: string | null;
  stripe_subscription_id: string | null;
  previous_tier: string | null;
  previous_verified: boolean | null;
  previous_featured: boolean | null;
  previous_sponsor: boolean | null;
};

async function getOrder(orderId: number): Promise<ListingOrder | null> {
  const rows = await sql<ListingOrder>(
    `select id, community_slug, community_name, tier, status, mode, checkout_token_hash,
            stripe_subscription_id, previous_tier, previous_verified, previous_featured, previous_sponsor
     from listing_orders where id = $1`,
    [orderId],
  );
  return rows[0] ?? null;
}

async function snapshotCommunity(order: ListingOrder) {
  if (order.previous_tier != null) return;
  const rows = order.community_slug
    ? await sql<{ tier: string; verified: boolean; featured: boolean; sponsor: boolean }>(
        "select tier, verified, featured, sponsor from communities where slug = $1",
        [order.community_slug],
      )
    : await sql<{ tier: string; verified: boolean; featured: boolean; sponsor: boolean }>(
        "select tier, verified, featured, sponsor from communities where lower(name) = lower($1)",
        [order.community_name],
      );
  const current = rows[0];
  if (!current) return;
  await sql(
    `update listing_orders
     set previous_tier = $2,
         previous_verified = $3,
         previous_featured = $4,
         previous_sponsor = $5
     where id = $1 and previous_tier is null`,
    [order.id, current.tier, current.verified, current.featured, current.sponsor],
  );
}

export async function recordSandboxUpgradeRequest(orderId: number, token: string) {
  const order = await getOrder(orderId);
  if (!order || order.mode !== "sandbox") return null;
  if (!checkoutTokenMatches(token, order.checkout_token_hash)) return null;
  if (order.status === "pending") {
    await sql(
      `update listing_orders
       set status = 'requested'
       where id = $1 and mode = 'sandbox' and status = 'pending'`,
      [orderId],
    );
    order.status = "requested";
  }
  return order;
}

export async function completePaidOrder(
  orderId: number,
  stripeIds: { subscriptionId?: string | null; customerId?: string | null } = {},
) {
  const order = await getOrder(orderId);
  if (!order || order.mode !== "stripe") return null;
  if (stripeIds.subscriptionId || stripeIds.customerId) {
    await sql(
      `update listing_orders
       set stripe_subscription_id = coalesce($2, stripe_subscription_id),
           stripe_customer_id = coalesce($3, stripe_customer_id)
       where id = $1`,
      [orderId, stripeIds.subscriptionId ?? null, stripeIds.customerId ?? null],
    );
  }
  if (order.status !== "paid") {
    await snapshotCommunity(order);
    await sql("update listing_orders set status = $2 where id = $1 and mode = 'stripe'", [orderId, "paid"]);
    if (order.tier === "verified" || order.tier === "featured" || order.tier === "sponsor") {
      await applyTier(order.community_slug, order.community_name, order.tier);
    }
  }
  return order;
}

export async function downgradeCanceledSubscription(input: {
  subscriptionId?: string | null;
  orderId?: number | null;
}) {
  const bySubscription = input.subscriptionId
    ? await sql<ListingOrder>(
        `select id, community_slug, community_name, tier, status, mode, checkout_token_hash,
                stripe_subscription_id, previous_tier, previous_verified, previous_featured, previous_sponsor
         from listing_orders
         where stripe_subscription_id = $1
         order by id desc
         limit 1`,
        [input.subscriptionId],
      )
    : [];
  const byOrder =
    bySubscription[0] || !input.orderId
      ? []
      : await sql<ListingOrder>(
          `select id, community_slug, community_name, tier, status, mode, checkout_token_hash,
                  stripe_subscription_id, previous_tier, previous_verified, previous_featured, previous_sponsor
           from listing_orders where id = $1`,
          [input.orderId],
        );
  const order = bySubscription[0] ?? byOrder[0];
  if (!order) return null;

  const communityRows = order.community_slug
    ? await sql<{ slug: string }>("select slug from communities where slug = $1", [order.community_slug])
    : await sql<{ slug: string }>("select slug from communities where lower(name) = lower($1)", [order.community_name]);
  const slug = communityRows[0]?.slug;
  if (slug) {
    if (order.previous_tier != null) {
      await sql(
        `update communities
         set tier = $2,
             verified = $3,
             featured = $4,
             sponsor = $5,
             updated_at = now()
         where slug = $1`,
        [
          slug,
          order.previous_tier,
          order.previous_verified ?? false,
          order.previous_featured ?? false,
          order.previous_sponsor ?? false,
        ],
      );
    } else {
      await sql(
        `update communities
         set featured = false,
             sponsor = false,
             tier = case when verified then 'verified' else 'none' end,
             updated_at = now()
         where slug = $1`,
        [slug],
      );
    }
  }

  await sql("update listing_orders set status = $2 where id = $1", [order.id, "canceled"]);
  return order;
}
