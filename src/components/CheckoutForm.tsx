"use client";

import { FormEvent, useMemo, useState } from "react";
import { TIER_PLANS, type PaidTier } from "@/lib/types";

export function CheckoutForm({
  stripeReady,
  initialTier,
}: {
  stripeReady: boolean;
  initialTier: PaidTier;
}) {
  const [tier, setTier] = useState<PaidTier>(initialTier);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState("");
  const plan = useMemo(() => TIER_PLANS[tier], [tier]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      tier,
      communityName: form.get("communityName"),
      communitySlug: form.get("communitySlug"),
      contactName: form.get("contactName"),
      contactEmail: form.get("contactEmail"),
      contactPhone: form.get("contactPhone"),
      city: form.get("city"),
      stateCode: form.get("stateCode"),
    };
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as {
      url?: string;
      error?: string;
    };
    if (!response.ok || !data.url) {
      setStatus("error");
      setError(data.error || "Checkout could not start. Please try again.");
      return;
    }
    window.location.href = data.url;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-paper p-6">
      <div>
        <p className="text-sm text-slate-soft">Selected plan</p>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          {(Object.keys(TIER_PLANS) as PaidTier[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTier(id)}
              className={`rounded-xl border px-3 py-3 text-left text-sm ${
                tier === id ? "border-teal bg-teal/10" : "border-line bg-ivory"
              }`}
            >
              <span className="block font-medium text-slate">{TIER_PLANS[id].name}</span>
              <span className="text-slate-soft">${TIER_PLANS[id].price}/mo</span>
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-slate-soft">{plan.summary}</p>
      {!stripeReady ? (
        <p className="rounded-xl bg-ivory px-3 py-2 text-sm text-slate-soft">
          Preview checkout is on. Stripe keys are not configured yet, so this flow saves an upgrade
          request and does not apply a paid listing tier.
        </p>
      ) : null}
      <label className="block text-sm">
        Community name
        <input name="communityName" required maxLength={160} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Existing listing slug (optional)
        <input name="communitySlug" maxLength={160} placeholder="harborlight-residences" className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="block text-sm">
          City
          <input name="city" maxLength={80} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
        <label className="block text-sm">
          State
          <input name="stateCode" maxLength={2} placeholder="CA" className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
      </div>
      <label className="block text-sm">
        Contact name
        <input name="contactName" required maxLength={120} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Contact email
        <input name="contactEmail" type="email" required maxLength={160} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Contact phone
        <input name="contactPhone" required maxLength={40} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      {status === "error" ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={status === "saving"}
        className="w-full rounded-xl bg-teal px-4 py-3 font-medium text-white hover:bg-teal-dark disabled:opacity-60"
      >
        {status === "saving"
          ? "Starting checkout…"
          : stripeReady
            ? `Continue to Stripe · $${plan.price}/mo`
            : `Save preview upgrade request · $${plan.price}/mo`}
      </button>
    </form>
  );
}
