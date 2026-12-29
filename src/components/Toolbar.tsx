"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/engineering", text: "During the Week" },
  { href: "/weekends", text: "In My Free Time" },
];

export function Toolbar() {
  const path = usePathname();
  return (
    <header className="bg-toolbar text-offwhite">
      <div className="mx-auto box-content flex max-w-[1080px] flex-wrap items-center justify-between gap-3 px-6 py-5">
        <Link href="/" className="inline-flex min-h-11 items-center text-2xl font-bold tracking-[-0.02em] underline">
          Alex Sanna
        </Link>
        <nav className="flex flex-wrap gap-x-7">
          {links.map(({ href, text }) => {
            const active = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`border-b-[3px] px-1 py-3 font-bold underline ${active ? "border-underline" : "border-transparent"}`}
              >
                {text}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}