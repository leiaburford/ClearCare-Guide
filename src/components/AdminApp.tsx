"use client";

import { FormEvent, useState } from "react";
import { formatTimestamp } from "@/lib/format";
import type { Community, Lead } from "@/lib/types";

type AdminPayload = {
  leads: Lead[];
  communities: Community[];
};

export function AdminApp({
  accessReady,
  initialAuthed,
  initialData,
}: {
  accessReady: boolean;
  initialAuthed: boolean;
  initialData: AdminPayload | null;
}) {
  const [authed, setAuthed] = useState(initialAuthed);
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState<AdminPayload | null>(initialData);
  const [csv, setCsv] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    const response = await fetch("/api/admin/dashboard");
    if (response.status === 401) {
      setAuthed(false);
      setData(null);
      return;
    }
    if (!response.ok) {
      setError("Could not load the dashboard.");
      return;
    }
    setAuthed(true);
    setData((await response.json()) as AdminPayload);
  }

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    if (response.status === 429) {
      setError("Too many sign-in attempts. Try again later.");
      return;
    }
    if (!response.ok) {
      setError("That admin token was not accepted.");
      return;
    }
    setToken("");
    await load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setData(null);
  }

  async function updateTier(slug: string, tier: string) {
    setNotice("");
    const response = await fetch("/api/admin/communities", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug, tier }),
    });
    if (!response.ok) {
      setNotice("Could not update that listing.");
      return;
    }
    await load();
  }

  async function importCsv(event: FormEvent) {
    event.preventDefault();
    setNotice("");
    const response = await fetch("/api/admin/communities/import", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv }),
    });
    const payload = (await response.json().catch(() => ({}))) as { imported?: number; error?: string };
    if (!response.ok) {
      setNotice(payload.error || "CSV import failed.");
      return;
    }
    setNotice(`Imported ${payload.imported ?? 0} communities.`);
    setCsv("");
    await load();
  }

  if (!accessReady) {
    return (
      <div className="rounded-2xl border border-line bg-paper p-6">
        <h1 className="font-serif text-3xl text-slate">Admin dashboard</h1>
        <p className="mt-3 text-slate-soft">
          Admin access is locked until the generated CLEARCARE_ADMIN_TOKEN secret is available.
        </p>
      </div>
    );
  }

  if (!authed) {
    return (
      <form onSubmit={login} className="mx-auto max-w-md rounded-2xl border border-line bg-paper p-6">
        <h1 className="font-serif text-3xl text-slate">Admin sign-in</h1>
        <p className="mt-2 text-sm text-slate-soft">Enter the admin token to view leads and manage listings.</p>
        <label className="mt-4 block text-sm">
          Admin token
          <input
            type="password"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2"
            required
          />
        </label>
        {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
        <button type="submit" className="mt-4 w-full rounded-xl bg-teal px-4 py-3 font-medium text-white">
          Open dashboard
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-slate">Admin dashboard</h1>
          <p className="text-sm text-slate-soft">Leads, listings, CSV import, and outreach export.</p>
        </div>
        <button type="button" onClick={logout} className="rounded-full border border-line px-4 py-2 text-sm">
          Sign out
        </button>
      </div>
      {notice ? <p className="text-sm text-teal">{notice}</p> : null}

      <section className="rounded-2xl border border-line bg-paper p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-slate">Leads</h2>
          <a href="/api/admin/leads/export" className="text-sm font-medium text-teal">
            Export leads CSV
          </a>
        </div>
        <div className="mt-4 max-w-full overflow-x-auto">
          <table className="min-w-[640px] text-left text-sm">
            <thead className="text-slate-soft">
              <tr>
                <th className="py-2 pr-3">When</th>
                <th className="py-2 pr-3">Community</th>
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2">Phone</th>
              </tr>
            </thead>
            <tbody>
              {(data?.leads ?? []).map((lead) => (
                <tr key={lead.id} className="border-t border-line">
                  <td className="py-2 pr-3 whitespace-nowrap">{formatTimestamp(lead.created_at)}</td>
                  <td className="py-2 pr-3">{lead.community_name}</td>
                  <td className="py-2 pr-3">{lead.full_name}</td>
                  <td className="py-2 pr-3">{lead.email}</td>
                  <td className="py-2">{lead.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(data?.leads.length ?? 0) === 0 ? <p className="mt-3 text-sm text-slate-soft">No inquiries yet.</p> : null}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-paper p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-slate">Listings and tiers</h2>
          <a href="/api/admin/outreach" className="text-sm font-medium text-teal">
            Export outreach list
          </a>
        </div>
        <div className="mt-4 max-w-full overflow-x-auto">
          <table className="min-w-[640px] text-left text-sm">
            <thead className="text-slate-soft">
              <tr>
                <th className="py-2 pr-3">Community</th>
                <th className="py-2 pr-3">Location</th>
                <th className="py-2 pr-3">Tier</th>
                <th className="py-2">Update</th>
              </tr>
            </thead>
            <tbody>
              {(data?.communities ?? []).map((community) => (
                <tr key={community.slug} className="border-t border-line">
                  <td className="py-2 pr-3">{community.name}</td>
                  <td className="py-2 pr-3">
                    {community.city}, {community.state_code}
                  </td>
                  <td className="py-2 pr-3">{community.tier}</td>
                  <td className="py-2">
                    <select
                      defaultValue={community.tier}
                      onChange={(event) => void updateTier(community.slug, event.target.value)}
                      className="rounded-lg border border-line bg-ivory px-2 py-1"
                    >
                      <option value="none">none</option>
                      <option value="verified">verified</option>
                      <option value="featured">featured</option>
                      <option value="sponsor">sponsor</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-serif text-2xl text-slate">Import communities via CSV</h2>
        <p className="mt-2 break-words text-sm text-slate-soft">
          Columns: slug, name, city, state, state_code, zip, address, care_types, price_min, price_max, room_types, amenities, phone, website, description
        </p>
        <form onSubmit={importCsv} className="mt-4 space-y-3">
          <textarea
            value={csv}
            onChange={(event) => setCsv(event.target.value)}
            rows={8}
            className="w-full rounded-xl border border-line bg-ivory px-3 py-2 font-mono text-xs"
            placeholder="slug,name,city,state,state_code,zip,..."
          />
          <button type="submit" className="rounded-xl bg-teal px-4 py-2 font-medium text-white">
            Import CSV
          </button>
        </form>
      </section>
    </div>
  );
}
