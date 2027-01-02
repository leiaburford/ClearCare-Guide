import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { formatPriceRange, plural } from "@/lib/format";
import { careCostBreakdown, getCitySummary, listCommunities } from "@/lib/queries";
import { itemListJsonLd } from "@/lib/seo";
import { citySeo, pageMetadata } from "@/lib/page-seo";
import { contextualLinks, faqJsonLd, rankingH1, rankingSection } from "@/lib/ranking-content";
import { ContextualLinks } from "@/components/ContextualLinks";
import { RankingGuide } from "@/components/RankingGuide";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const summary = await getCitySummary(state, city);
  if (!summary) return { title: { absolute: "City not found | ClearCare Guide" } };
  return pageMetadata(`/states/${state}/${city}`, citySeo(summary));
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const summary = await getCitySummary(state, city);
  if (!summary) notFound();
  const [communities, costs, siteUrl] = await Promise.all([
    listCommunities({ state, city }),
    careCostBreakdown({ stateSlug: state, citySlug: city }),
    getSiteUrl(),
  ]);
  const path = `/states/${state}/${city}`;
  const section = rankingSection(path);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListJsonLd(`${summary.city} senior living`, communities, siteUrl)} />
      {section ? <JsonLd data={faqJsonLd(section.faq)} /> : null}
      <p className="text-sm text-teal">
        <Link href={`/states/${state}`}>{summary.state}</Link> / {summary.city}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-slate">
        {rankingH1(path, `${summary.city}, ${summary.state_code} senior living`)}
      </h1>
      <p className="mt-3 max-w-2xl text-slate-soft">
        {plural(summary.community_count, "community", "communities")}. {formatPriceRange(summary.avg_min, summary.avg_max)}.
      </p>
      <ContextualLinks links={contextualLinks(path)} />
      {section ? <RankingGuide section={section} /> : null}
      <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-serif text-2xl text-slate">Local average cost breakdown</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {costs.map((row) => (
            <div key={row.care_type} className="rounded-xl bg-ivory px-4 py-3">
              <p className="font-medium text-slate">{row.care_type}</p>
              <p className="text-sm text-teal">{formatPriceRange(row.avg_min, row.avg_max)}</p>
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
