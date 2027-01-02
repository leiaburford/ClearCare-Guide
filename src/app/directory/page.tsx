import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { listCommunities, listStates } from "@/lib/queries";
import { itemListJsonLd } from "@/lib/seo";
import { plural } from "@/lib/format";
import { getSiteUrl } from "@/lib/site-url";
import { CARE_TYPES } from "@/lib/types";
import { contextualLinks } from "@/lib/ranking-content";
import { ContextualLinks } from "@/components/ContextualLinks";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Senior living directory",
  description: "Filter senior living communities by state, city, care type, budget, and verified status.",
  alternates: { canonical: "/directory" },
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = first(params.q);
  const state = first(params.state);
  const city = first(params.city);
  const care = first(params.care);
  const budgetMin = Number(first(params.budgetMin) || "");
  const budgetMax = Number(first(params.budgetMax) || "");
  const verifiedOnly = first(params.verified) === "1";

  const [communities, states, siteUrl] = await Promise.all([
    listCommunities({
      q: q || undefined,
      state: state || undefined,
      city: city || undefined,
      care: care || undefined,
      budgetMin: Number.isFinite(budgetMin) && budgetMin > 0 ? budgetMin : undefined,
      budgetMax: Number.isFinite(budgetMax) && budgetMax > 0 ? budgetMax : undefined,
      verifiedOnly,
    }),
    listStates(),
    getSiteUrl(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListJsonLd("ClearCare Guide directory", communities, siteUrl)} />
      <h1 className="font-serif text-4xl text-slate">Senior living directory</h1>
      <p className="mt-2 max-w-2xl text-slate-soft">
        Filter verified communities by location, care type, monthly budget, and verified status. Contact
        communities directly from each listing.
      </p>
      <ContextualLinks links={contextualLinks("/directory")} intro="Browse" />

      <form method="get" className="mt-6 grid gap-3 rounded-2xl border border-line bg-paper p-4 md:grid-cols-3">
        <label className="text-sm">
          Search
          <input name="q" defaultValue={q} placeholder="City, state, or ZIP" className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
        <label className="text-sm">
          State
          <select name="state" defaultValue={state} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2">
            <option value="">All states</option>
            {states.map((item) => (
              <option key={item.state_slug} value={item.state_slug}>
                {item.state}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          City
          <input name="city" defaultValue={city} placeholder="Austin" className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
        <label className="text-sm">
          Care type
          <select name="care" defaultValue={care} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2">
            <option value="">All care types</option>
            {CARE_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Minimum budget
          <input name="budgetMin" type="number" min={0} defaultValue={first(params.budgetMin)} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
        <label className="text-sm">
          Maximum budget
          <input name="budgetMax" type="number" min={0} defaultValue={first(params.budgetMax)} className="mt-1 w-full rounded-xl border border-line bg-ivory px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input type="checkbox" name="verified" value="1" defaultChecked={verifiedOnly} />
          Verified listings only
        </label>
        <button type="submit" className="rounded-xl bg-teal px-4 py-2 font-medium text-white hover:bg-teal-dark">
          Apply filters
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-soft">
        {plural(communities.length, "community", "communities")}{" "}
        {communities.length === 1 ? "matches" : "match"} these filters.
      </p>
      {communities.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-line bg-paper p-6 text-slate-soft">
          No communities match those filters. Try a broader budget, another care type, or turn off
          verified-only.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {communities.map((community) => (
            <CommunityCard key={community.slug} community={community} />
          ))}
        </div>
      )}
    </main>
  );
}
