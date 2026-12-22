import Link from "next/link";
import { formatPriceRange } from "@/lib/format";
import type { Community } from "@/lib/types";

export function CommunityCard({ community }: { community: Community }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-paper p-5 shadow-sm">
      <div className="flex flex-wrap gap-2 text-xs">
        {community.is_sample ? (
          <span className="rounded-full bg-ivory px-2 py-1 text-slate-soft">Sample listing</span>
        ) : null}
        {community.sponsor ? (
          <span className="rounded-full bg-teal px-2 py-1 text-white">City sponsor</span>
        ) : null}
        {community.featured ? (
          <span className="rounded-full bg-gold/15 px-2 py-1 text-gold">Featured</span>
        ) : null}
        {community.verified ? (
          <span className="rounded-full bg-teal/10 px-2 py-1 text-teal">Verified</span>
        ) : null}
      </div>
      <h3 className="mt-3 font-serif text-xl text-slate">
        <Link href={`/communities/${community.slug}`} className="hover:text-teal">
          {community.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-soft">
        {community.city}, {community.state_code} {community.zip}
      </p>
      <p className="mt-3 text-sm font-medium text-teal">{formatPriceRange(community.price_min, community.price_max)}</p>
      <p className="mt-2 text-sm text-slate-soft">{community.care_types.join(" · ")}</p>
      <div className="mt-auto pt-4">
        <Link
          href={`/communities/${community.slug}`}
          className="text-sm font-medium text-teal hover:text-teal-dark"
        >
          View pricing and contact →
        </Link>
      </div>
    </article>
  );
}
