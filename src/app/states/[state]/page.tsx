import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { formatMoney, plural } from "@/lib/format";
import { careCostBreakdown, getStateSummary, listCitiesForState, listCommunities } from "@/lib/queries";
import { itemListJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const summary = await getStateSummary(state);
  if (!summary) return { title: "State not found" };
  return {
    title: `${summary.state} senior living costs`,
    description: `Compare sample senior living communities and average monthly price ranges in ${summary.state}.`,
  };
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const summary = await getStateSummary(state);
  if (!summary) notFound();
  const [cities, communities, costs] = await Promise.all([
    listCitiesForState(state),
    listCommunities({ state }),
    careCostBreakdown({ stateSlug: state }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListJsonLd(`${summary.state} senior living`, communities)} />
      <p className="text-sm text-teal">
        <Link href="/directory">Directory</Link> / {summary.state}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-slate">{summary.state} senior living</h1>
      <p className="mt-3 max-w-2xl text-slate-soft">
        {plural(summary.community_count, "sample community", "sample communities")}. Average monthly range{" "}
        {formatMoney(summary.avg_min)}–{formatMoney(summary.avg_max)}.
      </p>

      <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-serif text-2xl text-slate">Average cost breakdown</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {costs.map((row) => (
            <div key={row.care_type} className="rounded-xl bg-ivory px-4 py-3">
              <p className="font-medium text-slate">{row.care_type}</p>
              <p className="text-sm text-teal">
                {formatMoney(row.avg_min)}–{formatMoney(row.avg_max)} / month
              </p>
              <p className="text-xs text-slate-soft">{row.community_count} sample listings</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl text-slate">Cities</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <Link
              key={city.city_slug}
              href={`/states/${state}/${city.city_slug}`}
              className="rounded-2xl border border-line bg-paper px-4 py-4 hover:border-teal"
            >
              <p className="font-medium text-slate">{city.city}</p>
              <p className="mt-1 text-sm text-slate-soft">
                {plural(city.community_count, "listing")} · {formatMoney(city.avg_min)}–{formatMoney(city.avg_max)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {communities.map((community) => (
          <CommunityCard key={community.slug} community={community} />
        ))}
      </section>
    </main>
  );
}
