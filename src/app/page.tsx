import Link from "next/link";
import { CommunityCard } from "@/components/CommunityCard";
import { JsonLd } from "@/components/JsonLd";
import { SearchForm } from "@/components/SearchForm";
import { formatPriceRange, plural } from "@/lib/format";
import { careCostBreakdown, getFeaturedCommunities, listStates } from "@/lib/queries";
import { homepageJsonLd } from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";
import { CARE_TYPES } from "@/lib/types";
import { contextualLinks } from "@/lib/ranking-content";
import { ContextualLinks } from "@/components/ContextualLinks";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featured, states, costs, siteUrl] = await Promise.all([
    getFeaturedCommunities(6),
    listStates(),
    careCostBreakdown(),
    getSiteUrl(),
  ]);

  return (
    <main>
      <JsonLd data={homepageJsonLd(siteUrl)} />
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-teal">ClearCare Guide</p>
            <h1 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-slate md:text-5xl">
              Senior living prices, without referral-broker noise.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-soft">
              Compare assisted living, memory care, independent living, and continuing care communities.
              See monthly ranges, then contact communities directly. No commissions. No lead resale.
            </p>
            <div className="mt-6">
              <SearchForm />
            </div>
            <ContextualLinks
              links={contextualLinks("/")}
              intro="Families comparing local options can start with"
            />
          </div>
          <aside className="rounded-3xl border border-line bg-ivory p-6">
            <p className="font-serif text-2xl text-slate">Why families use this directory</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-soft">
              <li>Published monthly ranges when a community lists them, otherwise contact for quote.</li>
              <li>Direct phone, website, and tour inquiry for each community.</li>
              <li>Anonymous, commission-free directory with no paid referral middlemen.</li>
              <li>Self-serve listing upgrades for communities that want to be found.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl text-slate">Verified communities</h2>
            <p className="mt-2 text-slate-soft">Published monthly ranges when a community lists them.</p>
          </div>
          <Link href="/directory" className="text-sm font-medium text-teal">
            View all listings
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((community) => (
            <CommunityCard key={community.slug} community={community} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl text-slate">Transparent pricing comparison</h2>
          <p className="mt-2 max-w-2xl text-slate-soft">
            Average published monthly ranges across communities that list pricing. Use these as a starting
            point, then confirm current pricing with each community.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-soft">
                <tr>
                  <th className="py-2 pr-4 font-medium">Care type</th>
                  <th className="py-2 pr-4 font-medium">Average range</th>
                  <th className="py-2 font-medium">Listings</th>
                </tr>
              </thead>
              <tbody>
                {costs.map((row) => (
                  <tr key={row.care_type} className="border-t border-line">
                    <td className="py-3 pr-4">{row.care_type}</td>
                    <td className="py-3 pr-4 text-teal">
                      {formatPriceRange(row.avg_min, row.avg_max)}
                    </td>
                    <td className="py-3">{row.community_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-serif text-3xl text-slate">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["1. Search", "Filter by city, state, ZIP, care type, and monthly budget."],
            ["2. Compare", "Review price ranges, room types, amenities, and care levels side by side."],
            ["3. Contact directly", "Call, visit the community website, or send a tour inquiry from the listing."],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-line bg-paper p-5">
              <h3 className="font-serif text-xl text-slate">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-soft">{copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {CARE_TYPES.filter((care) => care !== "Continuing Care").map((care) => (
            <Link
              key={care}
              href={`/directory?care=${encodeURIComponent(care)}`}
              className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-slate-soft hover:border-teal hover:text-teal"
            >
              {care}
            </Link>
          ))}
        </div>
      </section>

      <section id="states" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl text-slate">Browse by state</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {states.map((state) => (
              <Link
                key={state.state_slug}
                href={`/states/${state.state_slug}`}
                className="rounded-2xl border border-line bg-ivory px-4 py-4 hover:border-teal"
              >
                <p className="font-medium text-slate">{state.state}</p>
                <p className="mt-1 text-sm text-slate-soft">
                  {plural(state.community_count, "community", "communities")} · {formatPriceRange(state.avg_min, state.avg_max)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
