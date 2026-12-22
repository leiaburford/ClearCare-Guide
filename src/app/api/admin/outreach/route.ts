import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { csvEscape } from "@/lib/format";
import { listAllCommunitiesAdmin } from "@/lib/queries";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const communities = await listAllCommunitiesAdmin();
  const header = ["name", "city", "state_code", "phone", "website", "tier", "verified", "featured", "sponsor"];
  const lines = [
    header.join(","),
    ...communities.map((community) =>
      [
        community.name,
        community.city,
        community.state_code,
        community.phone,
        community.website,
        community.tier,
        community.verified,
        community.featured,
        community.sponsor,
      ]
        .map(csvEscape)
        .join(","),
    ),
  ];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=clearcare-outreach.csv",
      "cache-control": "private, no-store",
    },
  });
}
