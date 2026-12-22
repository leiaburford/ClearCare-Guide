import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { listAllCommunitiesAdmin, listLeads } from "@/lib/queries";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const [leads, communities] = await Promise.all([listLeads(), listAllCommunitiesAdmin()]);
  return NextResponse.json(
    { leads, communities },
    { headers: { "cache-control": "private, no-store" } },
  );
}
