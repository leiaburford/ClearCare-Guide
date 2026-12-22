import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { sql } from "@/lib/db";
import { clip, isTrustedBrowserRequest } from "@/lib/request";

export async function PATCH(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as { slug?: unknown; tier?: unknown } | null;
  const slug = clip(body?.slug, 160);
  const tier = clip(body?.tier, 40);
  if (!slug || !["none", "verified", "featured", "sponsor"].includes(tier)) {
    return NextResponse.json({ error: "Invalid listing update." }, { status: 400 });
  }
  await sql(
    `update communities
     set tier = $2,
         verified = $3,
         featured = $4,
         sponsor = $5,
         updated_at = now()
     where slug = $1`,
    [slug, tier, tier !== "none", tier === "featured" || tier === "sponsor", tier === "sponsor"],
  );
  return NextResponse.json({ ok: true });
}
