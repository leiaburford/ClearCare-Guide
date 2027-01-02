import Link from "next/link";
import type { ContextualLink } from "@/lib/ranking-content";

export function ContextualLinks({
  links,
  intro = "Related pages:",
}: {
  links: ContextualLink[];
  intro?: string;
}) {
  if (links.length === 0) return null;

  return (
    <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-soft">
      {intro}{" "}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? (index === links.length - 1 ? " and " : ", ") : null}
          <Link href={link.href} className="font-medium text-teal hover:text-teal-dark">
            {link.anchor}
          </Link>
        </span>
      ))}
      .
    </p>
  );
}
