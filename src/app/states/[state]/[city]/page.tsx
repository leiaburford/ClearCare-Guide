import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { formatMoney, plural } from "@/lib/format";
import { careCostBreakdown, getCitySummary, listCommunities } from "@/lib/queries";
import { itemListJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const summary = await getCitySummary(state, city);
  if (!summary) return { title: "City not found" };
  return {
    title: `${summary.city}, ${summary.state_code} senior living`,
    description: `Sample senior living, assisted living, and memory care communities in ${summary.city}, ${summary.state}, with average monthly price ranges.`,
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const summary = await getCitySummary(state, city);
  if (!summary) notFound();
  const [communities, costs] = await Promise.all([
    listCommunities({ state, city }),
    careCostBreakdown({ stateSlug: state, citySlug: city }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListJsonLd(`${summary.city} senior living`, communities)} />
      <p className="text-sm text-teal">
        <Link href={`/states/${state}`}>{summary.state}</Link> / {summary.city}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-slate">
        {summary.city}, {summary.state_code} senior living
      </h1>
      <p className="mt-3 max-w-2xl text-slate-soft">
        {plural(summary.community_count, "sample community", "sample communities")}. Average monthly range{" "}
        {formatMoney(summary.avg_min)}–{formatMoney(summary.avg_max)}.
      </p>
      <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-serif text-2xl text-slate">Local average cost breakdown</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {costs.map((row) => (
            <div key={row.care_type} className="rounded-xl bg-ivory px-4 py-3">
              <p className="font-medium text-slate">{row.care_type}</p>
              <p className="text-sm text-teal">
                {formatMoney(row.avg_min)}–{formatMoney(row.avg_max)} / month
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {communities.map((community) => (
          <CommunityCard key={community.slug} community={community} />
        ))}
      </section>
    </main>
  );
}
