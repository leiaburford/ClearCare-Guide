import { NextResponse } from "next/server";
import { clearAdminCookieOptions } from "@/lib/auth";
import { isTrustedBrowserRequest } from "@/lib/request";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  const cookie = clearAdminCookieOptions();
  response.cookies.set(cookie.name, "", cookie);
  return response;
}
