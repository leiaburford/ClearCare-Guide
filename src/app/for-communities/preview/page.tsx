import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { planFor, parsePaidTier } from "@/lib/billing";
import { CHECKOUT_COOKIE, checkoutTokenMatches, parseCheckoutCookie } from "@/lib/checkout-token";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Preview listing checkout",
  description: "Preview checkout for a ClearCare Guide community listing upgrade.",
  alternates: { canonical: "/for-communities/preview" },
  robots: { index: false, follow: false },
};

export default async function PreviewCheckoutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderId = Number(Array.isArray(params.order) ? params.order[0] : params.order);
  if (!Number.isInteger(orderId) || orderId <= 0) redirect("/for-communities");

  const jar = await cookies();
  const parsed = parseCheckoutCookie(jar.get(CHECKOUT_COOKIE)?.value);
  if (!parsed || parsed.orderId !== orderId) redirect("/for-communities");

  const rows = await sql<{
    id: number;
    community_name: string;
    tier: string;
    amount_cents: number;
    status: string;
    contact_email: string;
    checkout_token_hash: string | null;
    mode: string;
  }>(
    `select id, community_name, tier, amount_cents, status, contact_email, checkout_token_hash, mode
     from listing_orders where id = $1`,
    [orderId],
  );
  const order = rows[0];
  if (!order || order.mode !== "sandbox" || !checkoutTokenMatches(parsed.token, order.checkout_token_hash)) {
    redirect("/for-communities");
  }
  const tier = parsePaidTier(order.tier);
  const plan = tier ? planFor(tier) : null;

  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-serif text-3xl text-slate">Preview checkout</h1>
      <p className="mt-3 text-slate-soft">
        Stripe keys are not configured, so this preview saves an upgrade request without a live charge
        and without applying Verified, Featured, or Sponsor placement. No card details are collected.
      </p>
      <div className="mt-6 rounded-2xl border border-line bg-paper p-5">
        <p className="text-sm text-slate-soft">Community</p>
        <p className="font-medium text-slate">{order.community_name}</p>
        <p className="mt-3 text-sm text-slate-soft">Plan</p>
        <p className="font-medium text-slate">
          {plan?.name ?? order.tier} · ${(order.amount_cents / 100).toFixed(0)}/mo
        </p>
        <p className="mt-3 text-sm text-slate-soft">Receipt email</p>
        <p className="font-medium text-slate">{order.contact_email}</p>
        <p className="mt-3 text-sm text-slate-soft">Status</p>
        <p className="font-medium text-slate">{order.status}</p>
      </div>
      {order.status === "pending" ? (
        <form action="/api/checkout/sandbox" method="post" className="mt-6">
          <input type="hidden" name="orderId" value={order.id} />
          <button type="submit" className="w-full rounded-xl bg-teal px-4 py-3 font-medium text-white hover:bg-teal-dark">
            Save preview upgrade request
          </button>
        </form>
      ) : (
        <p className="mt-6 text-teal">This preview request is already saved.</p>
      )}
    </main>
  );
}
