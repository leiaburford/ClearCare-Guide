import Link from "next/link";
import { getStripe } from "@/lib/billing";
import { sql } from "@/lib/db";
import { completePaidOrder } from "@/lib/listings";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Listing upgrade received",
  description: "Confirmation that a ClearCare Guide listing upgrade request was received.",
  alternates: { canonical: "/for-communities/success" },
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderId = Number(Array.isArray(params.order) ? params.order[0] : params.order);
  let paid = false;
  if (Number.isFinite(orderId)) {
    const stripe = getStripe();
    const rows = await sql<{ stripe_session_id: string | null; status: string; mode: string }>(
      "select stripe_session_id, status, mode from listing_orders where id = $1",
      [orderId],
    );
    const order = rows[0];
    if (stripe && order?.mode === "stripe" && order.stripe_session_id && order.status !== "paid") {
      const session = await stripe.checkout.sessions.retrieve(order.stripe_session_id);
      if (session.payment_status === "paid") {
        await completePaidOrder(orderId, {
          subscriptionId: typeof session.subscription === "string" ? session.subscription : session.subscription?.id,
          customerId: typeof session.customer === "string" ? session.customer : session.customer?.id,
        });
        paid = true;
      }
    } else if (order?.mode === "stripe" && order.status === "paid") {
      paid = true;
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Listing upgrade received</h1>
      <p className="mt-4 leading-7 text-slate-soft">
        {paid
          ? "Thank you. Stripe confirmed payment, and the selected ClearCare Guide plan is recorded. Families can still contact your community directly."
          : "Thank you. Your listing upgrade request is saved. Preview checkout records the request only. Paid Verified, Featured, or Sponsor placement is applied after Stripe reports payment_status paid."}
      </p>
      <Link href="/directory" className="mt-6 inline-flex rounded-full bg-teal px-5 py-2 text-white">
        Return to the directory
      </Link>
    </main>
  );
}
