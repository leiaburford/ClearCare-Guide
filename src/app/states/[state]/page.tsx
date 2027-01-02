import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { formatPriceRange, plural } from "@/lib/format";
import { careCostBreakdown, getStateSummary, listCitiesForState, listCommunities } from "@/lib/queries";
import { itemListJsonLd } from "@/lib/seo";
import { mainCityName, pageMetadata, stateSeo } from "@/lib/page-seo";
import { contextualLinks, faqJsonLd, rankingH1, rankingSection } from "@/lib/ranking-content";
import { ContextualLinks } from "@/components/ContextualLinks";
import { RankingGuide } from "@/components/RankingGuide";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const summary = await getStateSummary(state);
  if (!summary) return { title: { absolute: "State not found | ClearCare Guide" } };
  const cities = await listCitiesForState(state);
  return pageMetadata(`/states/${state}`, stateSeo(summary, mainCityName(cities)));
}

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const summary = await getStateSummary(state);
  if (!summary) notFound();
  const [cities, communities, costs, siteUrl] = await Promise.all([
    listCitiesForState(state),
    listCommunities({ state }),
    careCostBreakdown({ stateSlug: state }),
    getSiteUrl(),
  ]);
  const path = `/states/${state}`;
  const section = rankingSection(path);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListJsonLd(`${summary.state} senior living`, communities, siteUrl)} />
      {section ? <JsonLd data={faqJsonLd(section.faq)} /> : null}
      <p className="text-sm text-teal">
        <Link href="/directory">Directory</Link> / {summary.state}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-slate">{rankingH1(path, `${summary.state} senior living`)}</h1>
      <p className="mt-3 max-w-2xl text-slate-soft">
        {plural(summary.community_count, "community", "communities")}. {formatPriceRange(summary.avg_min, summary.avg_max)}.
      </p>
      <ContextualLinks links={contextualLinks(path)} />
      {section ? <RankingGuide section={section} /> : null}

      <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-serif text-2xl text-slate">Average cost breakdown</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {costs.map((row) => (
            <div key={row.care_type} className="rounded-xl bg-ivory px-4 py-3">
              <p className="font-medium text-slate">{row.care_type}</p>
              <p className="text-sm text-teal">{formatPriceRange(row.avg_min, row.avg_max)}</p>
              <p className="text-xs text-slate-soft">{plural(row.community_count, "listing")}</p>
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
                {plural(city.community_count, "listing")} · {formatPriceRange(city.avg_min, city.avg_max)}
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
