"use client";

import { CARE_TYPES } from "@/lib/types";

export function SearchForm({
  action = "/directory",
  defaultQuery = "",
  defaultCare = "",
}: {
  action?: string;
  defaultQuery?: string;
  defaultCare?: string;
}) {
  return (
    <form action={action} method="get" className="rounded-2xl border border-line bg-paper p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="mb-1 block text-sm text-slate-soft">City, state, or ZIP</span>
          <input
            type="search"
            name="q"
            defaultValue={defaultQuery}
            placeholder="Austin, TX or 78704"
            className="w-full rounded-xl border border-line bg-ivory px-4 py-3 text-slate"
          />
        </label>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-xl bg-teal px-6 py-3 font-medium text-white hover:bg-teal-dark md:w-auto"
          >
            Search communities
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {CARE_TYPES.map((care) => (
          <button
            key={care}
            type="submit"
            name="care"
            value={care}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm ${
              defaultCare === care
                ? "border-teal bg-teal text-white"
                : "border-line bg-ivory text-slate-soft hover:border-teal hover:text-teal"
            }`}
          >
            {care}
          </button>
        ))}
      </div>
    </form>
  );
}
