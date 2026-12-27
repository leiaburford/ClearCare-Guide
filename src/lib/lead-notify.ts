type LeadNotice = {
  id: number;
  communitySlug: string;
  communityName: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string | null;
  message: string;
};

function httpsUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

async function postLeadWebhook(lead: LeadNotice): Promise<void> {
  const endpoint = httpsUrl(process.env.LEAD_WEBHOOK_URL?.trim() ?? "");
  if (!endpoint) return;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      type: "tour_inquiry",
      lead,
    }),
  });
  if (!response.ok) {
    throw new Error(`Lead webhook returned ${response.status}`);
  }
}

async function sendLeadEmail(lead: LeadNotice): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = process.env.FROM_EMAIL?.trim() ?? "";
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim() ?? "";
  if (!apiKey || !from || !to) return;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New ClearCare Guide inquiry for ${lead.communityName}`,
      text: [
        `Community: ${lead.communityName}`,
        `Name: ${lead.fullName}`,
        `Email: ${lead.email}`,
        `Phone: ${lead.phone}`,
        `Preferred date: ${lead.preferredDate ?? "Not provided"}`,
        "",
        lead.message,
      ].join("\n"),
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend returned ${response.status}`);
  }
}

export async function notifyLead(lead: LeadNotice): Promise<void> {
  const results = await Promise.allSettled([postLeadWebhook(lead), sendLeadEmail(lead)]);
  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Lead notification failed");
    }
  }
}
