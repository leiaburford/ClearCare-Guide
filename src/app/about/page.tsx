export const metadata = {
  title: "About",
  description:
    "ClearCare Guide is an independent senior-living community directory for families comparing care options and monthly price ranges.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-4xl text-slate">About ClearCare Guide</h1>
      <div className="mt-6 space-y-4 leading-7 text-slate-soft">
        <p>
          ClearCare Guide is an independent senior-living community directory. Families can browse
          senior living, assisted living, memory care, independent living, and continuing care
          communities, compare published monthly price ranges, and contact communities directly.
        </p>
        <p>
          The directory is commission-free. It does not take referral commissions and does not sell
          family inquiries to placement brokers. Communities can claim a listing and choose a
          self-serve visibility plan.
        </p>
        <p>
          Listings include verified communities. When a community publishes monthly rates, those ranges
          appear on the listing. When pricing is not published, the directory says to contact the
          community for a quote.
        </p>
        <p>
          ClearCare Guide is a directory, not a care provider. Confirm pricing, availability, licensing,
          and care details with each community before making a decision.
        </p>
      </div>
    </main>
  );
}
