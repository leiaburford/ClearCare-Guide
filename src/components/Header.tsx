import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/directory", label: "Directory" },
  { href: "/#states", label: "Browse states" },
  { href: "/for-communities", label: "For communities" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/icon-192.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full"
          />
          <span className="min-w-0">
            <span className="block font-serif text-xl leading-none text-slate">ClearCare Guide</span>
            <span className="text-xs tracking-wide text-slate-soft">Commission-free senior living directory</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-soft md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-teal">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/directory"
          className="shrink-0 whitespace-nowrap rounded-full bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal-dark"
        >
          Find care
        </Link>
      </div>
      <nav className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 pb-3 text-sm text-slate-soft md:hidden">
        {links.map((link) => (
          <Link key={link.label} href={link.href} className="whitespace-nowrap hover:text-teal">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
