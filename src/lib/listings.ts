import { sql } from "@/lib/db";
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

export async function completeOrder(orderId: number) {
  const rows = await sql<{
    id: number;
    community_slug: string | null;
    community_name: string;
    tier: string;
    status: string;
  }>("select id, community_slug, community_name, tier, status from listing_orders where id = $1", [orderId]);
  const order = rows[0];
  if (!order) return null;
  if (order.status !== "paid") {
    await sql("update listing_orders set status = $2 where id = $1", [orderId, "paid"]);
    if (order.tier === "verified" || order.tier === "featured" || order.tier === "sponsor") {
      await applyTier(order.community_slug, order.community_name, order.tier);
    }
  }
  return order;
}
