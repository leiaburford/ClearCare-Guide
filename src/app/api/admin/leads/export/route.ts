import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { csvEscape } from "@/lib/format";
import { listLeads } from "@/lib/queries";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const leads = await listLeads();
  const header = ["id", "created_at", "community_name", "community_slug", "full_name", "email", "phone", "preferred_date", "message"];
  const lines = [
    header.join(","),
    ...leads.map((lead) =>
      [
        lead.id,
        lead.created_at,
        lead.community_name,
        lead.community_slug,
        lead.full_name,
        lead.email,
        lead.phone,
        lead.preferred_date,
        lead.message,
      ]
        .map(csvEscape)
        .join(","),
    ),
  ];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=clearcare-leads.csv",
      "cache-control": "private, no-store",
    },
  });
}
