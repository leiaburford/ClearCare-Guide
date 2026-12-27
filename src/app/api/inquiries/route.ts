import { NextResponse } from "next/server";
import { notifyLead } from "@/lib/lead-notify";
import { countRecentLeads, getCommunityBySlug, insertLead } from "@/lib/queries";
import { clip, isEmail, isTrustedBrowserRequest } from "@/lib/request";

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  const recent = await countRecentLeads();
  if (recent >= 40) {
    return NextResponse.json({ error: "Please try again in a few minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const communitySlug = clip(body.communitySlug, 160);
  const fullName = clip(body.fullName, 120);
  const email = clip(body.email, 160);
  const phone = clip(body.phone, 40);
  const preferredDate = clip(body.preferredDate, 40) || null;
  const message = clip(body.message, 2000);

  if (!communitySlug || !fullName || !isEmail(email) || phone.length < 7 || message.length < 8) {
    return NextResponse.json({ error: "Please complete the inquiry form." }, { status: 400 });
  }

  const community = await getCommunityBySlug(communitySlug);
  if (!community) {
    return NextResponse.json({ error: "Community not found." }, { status: 404 });
  }

  const id = await insertLead({
    communityId: community.id,
    communitySlug: community.slug,
    communityName: community.name,
    fullName,
    email,
    phone,
    preferredDate,
    message,
  });

  await notifyLead({
    id,
    communitySlug: community.slug,
    communityName: community.name,
    fullName,
    email,
    phone,
    preferredDate,
    message,
  });

  return NextResponse.json({ id });
}
