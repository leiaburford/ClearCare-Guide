import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { formatMoney, formatPriceRange, isSafeHttpUrl } from "@/lib/format";
import { getCommunityBySlug } from "@/lib/queries";
import { communitySeo, pageMetadata } from "@/lib/page-seo";
import { contextualLinks, faqJsonLd, rankingH1, rankingSection } from "@/lib/ranking-content";
import { ContextualLinks } from "@/components/ContextualLinks";
import { RankingGuide } from "@/components/RankingGuide";
import { communityJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = await getCommunityBySlug(slug);
  if (!community) return { title: { absolute: "Community not found | ClearCare Guide" } };
  return pageMetadata(`/communities/${community.slug}`, communitySeo(community));
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = await getCommunityBySlug(slug);
  if (!community) notFound();
  const website = isSafeHttpUrl(community.website) ? community.website : null;
  const hasPublishedPrice = community.price_min != null || community.price_max != null;
  const showRange =
    community.price_min != null && community.price_max != null && community.price_max !== community.price_min;
  const path = `/communities/${community.slug}`;
  const section = rankingSection(path);

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.3fr_0.7fr]">
      <JsonLd data={communityJsonLd(community)} />
      {section ? <JsonLd data={faqJsonLd(section.faq)} /> : null}
      <article>
        <p className="text-sm text-teal">
          <Link href={`/states/${community.state_slug}`}>{community.state}</Link>
          {" / "}
          <Link href={`/states/${community.state_slug}/${community.city_slug}`}>{community.city}</Link>
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {community.verified ? <span className="rounded-full bg-teal/10 px-2 py-1 text-teal">Verified</span> : null}
          {community.featured ? <span className="rounded-full bg-gold/15 px-2 py-1 text-gold">Featured</span> : null}
          {community.sponsor ? <span className="rounded-full bg-teal px-2 py-1 text-white">City sponsor</span> : null}
        </div>
        <h1 className="mt-3 font-serif text-4xl text-slate">{rankingH1(path, community.name)}</h1>
        <p className="mt-2 text-slate-soft">
          {community.address}, {community.city}, {community.state_code} {community.zip}
        </p>
        <p className="mt-4 text-lg font-medium text-teal">{formatPriceRange(community.price_min, community.price_max)}</p>
        <p className="mt-4 leading-7 text-slate-soft">{community.description}</p>

        <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
          <h2 className="font-serif text-2xl text-slate">Pricing breakdown</h2>
          <p className="mt-2 text-sm text-slate-soft">
            {formatPriceRange(community.price_min, community.price_max)}. Confirm current rates, care fees, and
            availability with the community.
          </p>
          {hasPublishedPrice ? (
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-soft">Starting at</dt>
                <dd className="font-medium text-slate">
                  {formatMoney((community.price_min ?? community.price_max) as number)}
                </dd>
              </div>
              {showRange ? (
                <div>
                  <dt className="text-sm text-slate-soft">Upper published range</dt>
                  <dd className="font-medium text-slate">{formatMoney(community.price_max as number)}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-paper p-5">
            <h2 className="font-serif text-xl text-slate">Care types</h2>
            <ul className="mt-3 space-y-1 text-sm text-slate-soft">
              {community.care_types.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {community.room_types.length > 0 ? (
            <div className="rounded-2xl border border-line bg-paper p-5">
              <h2 className="font-serif text-xl text-slate">Room types</h2>
              <ul className="mt-3 space-y-1 text-sm text-slate-soft">
                {community.room_types.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {community.amenities.length > 0 ? (
          <section className="mt-6 rounded-2xl border border-line bg-paper p-5">
            <h2 className="font-serif text-xl text-slate">Amenities</h2>
            <ul className="mt-3 grid gap-2 text-sm text-slate-soft sm:grid-cols-2">
              {community.amenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-6 rounded-2xl border border-line bg-paper p-5">
          <h2 className="font-serif text-xl text-slate">Contact the community directly</h2>
          <p className="mt-2 text-sm text-slate-soft">Phone: {community.phone}</p>
          {website ? (
            <p className="mt-1 text-sm">
              Website:{" "}
              <a href={website} className="text-teal" rel="noopener noreferrer">
                {website}
              </a>
            </p>
          ) : null}
        </section>
        {section ? <RankingGuide section={section} /> : null}
        <ContextualLinks links={contextualLinks(path)} />
      </article>
      <aside>
        <InquiryForm communitySlug={community.slug} communityName={community.name} />
      </aside>
    </main>
  );
}
