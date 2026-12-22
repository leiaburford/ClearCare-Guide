import { sql } from "@/lib/db";

const WINDOW_MINUTES = 15;
const MAX_FAILURES = 8;

export function proxySafeClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    // The nearest trusted proxy appends the address it observed. The leftmost
    // value can be supplied by the caller, so it is not used for rate limiting.
    if (hops.length > 0) return hops[hops.length - 1].slice(0, 80);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 80);
  return "unknown";
}

export async function adminLoginBlocked(clientKey: string): Promise<boolean> {
  const rows = await sql<{ count: number }>(
    `select count(*)::int as count
     from admin_login_attempts
     where client_key = $1
       and attempted_at > now() - make_interval(mins => $2)`,
    [clientKey, WINDOW_MINUTES],
  );
  return (rows[0]?.count ?? 0) >= MAX_FAILURES;
}

export async function recordAdminLoginFailure(clientKey: string): Promise<void> {
  await sql("insert into admin_login_attempts (client_key) values ($1)", [clientKey]);
  await sql("delete from admin_login_attempts where attempted_at < now() - interval '1 day'");
}
