import Link from "next/link";
import { getStripe } from "@/lib/billing";
import { sql } from "@/lib/db";
import { completeOrder } from "@/lib/listings";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Listing upgrade received",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderId = Number(Array.isArray(params.order) ? params.order[0] : params.order);
  if (Number.isFinite(orderId)) {
    const stripe = getStripe();
    const rows = await sql<{ stripe_session_id: string | null; status: string }>(
      "select stripe_session_id, status from listing_orders where id = $1",
      [orderId],
    );
    const order = rows[0];
    if (stripe && order?.stripe_session_id && order.status !== "paid") {
      const session = await stripe.checkout.sessions.retrieve(order.stripe_session_id);
      if (session.status === "complete") {
        await completeOrder(orderId);
      }
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Listing upgrade received</h1>
      <p className="mt-4 leading-7 text-slate-soft">
        Thank you. The selected ClearCare Guide plan is recorded. If Stripe is connected, billing
        continues on the recurring plan you chose. Families can still contact your community directly.
      </p>
      <Link href="/directory" className="mt-6 inline-flex rounded-full bg-teal px-5 py-2 text-white">
        Return to the directory
      </Link>
    </main>
  );
}
