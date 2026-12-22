import { CheckoutForm } from "@/components/CheckoutForm";
import { stripeConfigured } from "@/lib/billing";
import { TIER_PLANS, type PaidTier } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "For communities",
  description: "Claim a ClearCare Guide listing with Verified, Featured, or Exclusive City Sponsor plans.",
};

export default async function ForCommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requested = Array.isArray(params.tier) ? params.tier[0] : params.tier;
  const initialTier: PaidTier =
    requested === "featured" || requested === "sponsor" || requested === "verified" ? requested : "verified";

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-4xl text-slate">For communities / claim your listing</h1>
      <p className="mt-3 max-w-2xl text-slate-soft">
        ClearCare Guide is a commission-free directory. Communities can claim a listing and choose a
        recurring placement plan. Families still contact you directly.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {(Object.keys(TIER_PLANS) as PaidTier[]).map((id) => (
          <div key={id} className="rounded-2xl border border-line bg-paper p-5">
            <h2 className="font-serif text-2xl text-slate">{TIER_PLANS[id].name}</h2>
            <p className="mt-2 text-3xl text-teal">${TIER_PLANS[id].price}/mo</p>
            <p className="mt-3 text-sm leading-6 text-slate-soft">{TIER_PLANS[id].summary}</p>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <CheckoutForm stripeReady={stripeConfigured()} initialTier={initialTier} />
      </div>
    </main>
  );
}
