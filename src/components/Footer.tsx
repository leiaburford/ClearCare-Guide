import Link from "next/link";
import { getSiteUrl } from "@/lib/site-url";

export async function Footer() {
  const siteUrl = await getSiteUrl();
  const host = siteUrl.replace(/^https?:\/\//, "");

  return (
    <footer className="mt-auto border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-lg text-slate">ClearCare Guide</p>
          <p className="mt-2 text-sm leading-6 text-slate-soft">
            A faceless, commission-free directory for families comparing senior living, assisted living,
            memory care, and independent living. Contact communities directly.
          </p>
          <p className="mt-3 text-sm text-slate-soft">{host}</p>
        </div>
        <div className="text-sm text-slate-soft">
          <p className="font-medium text-slate">Explore</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link href="/directory">Full directory</Link>
            <Link href="/for-communities">Claim a listing</Link>
            <Link href="/about">How ClearCare works</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <div className="text-sm text-slate-soft">
          <p className="font-medium text-slate">Pricing notice</p>
          <p className="mt-3 leading-6">
            Some communities publish monthly ranges and others ask families to contact them for a quote.
            Confirm pricing, availability, and care details with each community.
          </p>
        </div>
      </div>
    </footer>
  );
}
