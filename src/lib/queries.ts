import { sql } from "@/lib/db";
import type { Community, DirectoryFilters, Lead } from "@/lib/types";

const COMMUNITY_COLUMNS = `
  id, slug, name, city, city_slug, state, state_code, state_slug, zip, address,
  care_types, price_min, price_max, room_types, amenities, phone, website, description,
  verified, featured, sponsor, tier, is_sample, published
`;

export async function listCommunities(filters: DirectoryFilters = {}): Promise<Community[]> {
  const clauses = ["published = true"];
  const params: unknown[] = [];

  if (filters.q) {
    params.push(`%${filters.q.trim()}%`);
    const i = params.length;
    clauses.push(
      `(city ilike $${i} or state ilike $${i} or state_code ilike $${i} or zip ilike $${i} or name ilike $${i})`,
    );
  }
  if (filters.state) {
    params.push(filters.state.trim().toLowerCase());
    const i = params.length;
    clauses.push(`(state_slug = $${i} or lower(state_code) = $${i} or lower(state) = $${i})`);
  }
  if (filters.city) {
    params.push(filters.city.trim().toLowerCase());
    const i = params.length;
    clauses.push(`(city_slug = $${i} or lower(city) = $${i})`);
  }
  if (filters.care) {
    params.push(filters.care);
    clauses.push(`$${params.length} = any(care_types)`);
  }
  if (typeof filters.budgetMin === "number") {
    params.push(filters.budgetMin);
    clauses.push(`price_min is not null and coalesce(price_max, price_min) >= $${params.length}`);
  }
  if (typeof filters.budgetMax === "number") {
    params.push(filters.budgetMax);
    clauses.push(`price_min is not null and price_min <= $${params.length}`);
  }
  if (filters.verifiedOnly) {
    clauses.push("verified = true");
  }

  return sql<Community>(
    `select ${COMMUNITY_COLUMNS}
     from communities
     where ${clauses.join(" and ")}
     order by sponsor desc, featured desc, verified desc, name asc`,
    params,
  );
}

export async function getCommunityBySlug(slug: string): Promise<Community | null> {
  const rows = await sql<Community>(
    `select ${COMMUNITY_COLUMNS} from communities where slug = $1 and published = true limit 1`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function getFeaturedCommunities(limit = 6): Promise<Community[]> {
  const featured = await sql<Community>(
    `select ${COMMUNITY_COLUMNS}
     from communities
     where published = true and (featured = true or sponsor = true)
     order by sponsor desc, featured desc, name asc
     limit $1`,
    [limit],
  );
  if (featured.length > 0) return featured;
  return sql<Community>(
    `select ${COMMUNITY_COLUMNS}
     from communities
     where published = true and verified = true
     order by (price_min is null), name asc
     limit $1`,
    [limit],
  );
}

export async function listStates(): Promise<
  { state: string; state_code: string; state_slug: string; community_count: number; avg_min: number | null; avg_max: number | null }[]
> {
  return sql(
    `select state, state_code, state_slug,
            count(*)::int as community_count,
            round(avg(price_min))::int as avg_min,
            round(avg(price_max))::int as avg_max
     from communities
     where published = true
     group by state, state_code, state_slug
     order by state asc`,
  );
}

export async function getStateSummary(stateSlug: string) {
  const rows = await sql<{
    state: string;
    state_code: string;
    state_slug: string;
    community_count: number;
    avg_min: number | null;
    avg_max: number | null;
  }>(
    `select state, state_code, state_slug,
            count(*)::int as community_count,
            round(avg(price_min))::int as avg_min,
            round(avg(price_max))::int as avg_max
     from communities
     where published = true and state_slug = $1
     group by state, state_code, state_slug`,
    [stateSlug],
  );
  return rows[0] ?? null;
}

export async function listCitiesForState(stateSlug: string) {
  return sql<{
    city: string;
    city_slug: string;
    community_count: number;
    avg_min: number | null;
    avg_max: number | null;
  }>(
    `select city, city_slug,
            count(*)::int as community_count,
            round(avg(price_min))::int as avg_min,
            round(avg(price_max))::int as avg_max
     from communities
     where published = true and state_slug = $1
     group by city, city_slug
     order by city asc`,
    [stateSlug],
  );
}

export async function getCitySummary(stateSlug: string, citySlug: string) {
  const rows = await sql<{
    city: string;
    city_slug: string;
    state: string;
    state_code: string;
    state_slug: string;
    community_count: number;
    avg_min: number | null;
    avg_max: number | null;
  }>(
    `select city, city_slug, state, state_code, state_slug,
            count(*)::int as community_count,
            round(avg(price_min))::int as avg_min,
            round(avg(price_max))::int as avg_max
     from communities
     where published = true and state_slug = $1 and city_slug = $2
     group by city, city_slug, state, state_code, state_slug`,
    [stateSlug, citySlug],
  );
  return rows[0] ?? null;
}

export async function careCostBreakdown(scope: { stateSlug?: string; citySlug?: string } = {}) {
  const clauses = ["published = true"];
  const params: unknown[] = [];
  if (scope.stateSlug) {
    params.push(scope.stateSlug);
    clauses.push(`state_slug = $${params.length}`);
  }
  if (scope.citySlug) {
    params.push(scope.citySlug);
    clauses.push(`city_slug = $${params.length}`);
  }
  return sql<{ care_type: string; avg_min: number | null; avg_max: number | null; community_count: number }>(
    `select care_type,
            round(avg(price_min))::int as avg_min,
            round(avg(price_max))::int as avg_max,
            count(*)::int as community_count
     from communities, unnest(care_types) as care_type
     where ${clauses.join(" and ")}
     group by care_type
     order by care_type asc`,
    params,
  );
}

export async function listAllCommunitiesAdmin(): Promise<Community[]> {
  return sql<Community>(
    `select ${COMMUNITY_COLUMNS} from communities order by state, city, name`,
  );
}

export async function listLeads(): Promise<Lead[]> {
  return sql<Lead>(
    `select id, community_id, community_slug, community_name, full_name, email, phone,
            preferred_date, message, created_at::text
     from leads
     order by created_at desc
     limit 500`,
  );
}

export async function insertLead(input: {
  communityId: number;
  communitySlug: string;
  communityName: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string | null;
  message: string;
}): Promise<number> {
  const rows = await sql<{ id: number }>(
    `insert into leads (
       community_id, community_slug, community_name, full_name, email, phone, preferred_date, message
     ) values ($1,$2,$3,$4,$5,$6,$7,$8)
     returning id`,
    [
      input.communityId,
      input.communitySlug,
      input.communityName,
      input.fullName,
      input.email,
      input.phone,
      input.preferredDate,
      input.message,
    ],
  );
  return rows[0].id;
}

export async function countRecentLeads(): Promise<number> {
  const rows = await sql<{ count: number }>(
    `select count(*)::int as count from leads where created_at > now() - interval '10 minutes'`,
  );
  return rows[0]?.count ?? 0;
}
