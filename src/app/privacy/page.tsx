export const metadata = {
  title: "Privacy",
  description: "How ClearCare Guide handles tour inquiries, listing checkout details, and community contact information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-4xl text-slate">Privacy</h1>
      <div className="mt-6 space-y-4 leading-7 text-slate-soft">
        <p>
          Tour and inquiry forms collect a name, email, phone number, preferred date, and message so a
          community can follow up. Those details are stored in the ClearCare Guide database and are
          visible to directory administrators.
        </p>
        <p>
          ClearCare Guide does not sell inquiry details to referral brokers. Community checkout forms
          collect a contact name, email, and phone number to record a listing upgrade.
        </p>
        <p>Questions about a listing should go to the community phone number or website on that page.</p>
      </div>
    </main>
  );
}
