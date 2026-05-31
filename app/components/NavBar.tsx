"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", segment: "" },
  { href: "/publishers", label: "Publishers", segment: "publishers" },
  { href: "/consoles", label: "Consoles", segment: "consoles" },
  { href: "/games", label: "Games", segment: "games" },
];

export default function NavBar() {
  const pathname = usePathname();
  const activeSegment = pathname.split("/")[1] ?? "";
  const visibleItems = navItems.filter((item) => item.segment !== activeSegment);

  return (
    <nav className="sticky top-0 z-50 border-b border-neon-cyan/60 bg-[#0f0c29]/95 px-4 py-3 shadow-neon-cyan backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-3">
        {visibleItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border-2 border-neon-cyan px-4 py-2 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-neon-cyan hover:text-black focus:outline-none focus:ring-4 focus:ring-neon-cyan"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
