import { NextResponse } from "next/server";
import { adminCookieOptions, createAdminSessionCookie, verifyAdminToken } from "@/lib/auth";
import { adminLoginBlocked, proxySafeClientKey, recordAdminLoginFailure } from "@/lib/rate-limit";
import { clip, isTrustedBrowserRequest } from "@/lib/request";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const clientKey = proxySafeClientKey(request);
  if (await adminLoginBlocked(clientKey)) {
    return NextResponse.json({ error: "Too many sign-in attempts. Try again later." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { token?: unknown } | null;
  const token = clip(body?.token, 200);
  if (!verifyAdminToken(token)) {
    await recordAdminLoginFailure(clientKey);
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  const cookie = adminCookieOptions();
  response.cookies.set(cookie.name, await createAdminSessionCookie(), cookie);
  return response;
}
