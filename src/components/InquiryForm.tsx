"use client";

import { FormEvent, useState } from "react";

export function InquiryForm({
  communitySlug,
  communityName,
}: {
  communitySlug: string;
  communityName: string;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState<number | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        communitySlug,
        fullName: form.get("fullName"),
        email: form.get("email"),
        phone: form.get("phone"),
        preferredDate: form.get("preferredDate"),
        message: form.get("message"),
      }),
    });
    const data = (await response.json().catch(() => ({}))) as { id?: number; error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error || "We could not send that inquiry. Please try again.");
      return;
    }
    setReference(data.id ?? null);
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-teal/30 bg-teal/5 p-5">
        <h3 className="font-serif text-xl text-slate">Inquiry received</h3>
        <p className="mt-2 text-sm leading-6 text-slate-soft">
          Your request for {communityName} is saved. This directory does not sell leads to referral
          brokers. Use the community phone number on this page if you want to follow up directly.
        </p>
        {reference ? <p className="mt-3 text-sm text-teal">Confirmation #{reference}</p> : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-paper p-5">
      <h3 className="font-serif text-xl text-slate">Schedule a tour / direct inquiry</h3>
      <p className="text-sm text-slate-soft">
        Send a note to {communityName}. ClearCare Guide stores the inquiry for follow-up and does not
        route families through paid referral networks.
      </p>
      <label className="block text-sm">
        Full name
        <input name="fullName" required maxLength={120} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required maxLength={160} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Phone
        <input name="phone" required maxLength={40} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Preferred tour date
        <input name="preferredDate" type="date" className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
      </label>
      <label className="block text-sm">
        Message
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={4}
          defaultValue={`I would like to schedule a tour of ${communityName} and confirm current monthly pricing.`}
          className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2"
        />
      </label>
      {status === "error" ? <p className="text-sm text-red-700">{message}</p> : null}
      <button
        type="submit"
        disabled={status === "saving"}
        className="w-full rounded-xl bg-teal px-4 py-3 font-medium text-white hover:bg-teal-dark disabled:opacity-60"
      >
        {status === "saving" ? "Sending…" : "Send direct inquiry"}
      </button>
    </form>
  );
}
