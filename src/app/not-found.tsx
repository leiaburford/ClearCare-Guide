import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "That listing or location is not in the current ClearCare Guide directory.",
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Page not found</h1>
      <p className="mt-3 text-slate-soft">That listing or location is not in the current directory.</p>
      <Link href="/directory" className="mt-6 inline-flex text-teal">
        Browse the directory
      </Link>
    </main>
  );
}
