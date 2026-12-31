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
      <div className="mx-auto flex flex-col items-center gap-3 p-4 sm:box-content sm:max-w-[1080px] sm:flex-row sm:flex-wrap sm:justify-between sm:px-6 sm:py-5">
        <Link href="/" className="inline-flex min-h-11 items-center text-[22px] font-bold tracking-[-0.02em] underline sm:text-2xl">
          Alex Sanna
        </Link>
        <nav className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-7">
          {links.map(({ href, text }) => {
            const active = path.startsWith(href);
            const state = active
              ? "max-sm:border-offwhite max-sm:bg-offwhite max-sm:text-ink sm:border-underline"
              : "max-sm:border-offwhite sm:border-transparent";
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center justify-center text-center font-bold max-sm:rounded-full max-sm:border max-sm:text-sm sm:border-b-[3px] sm:px-1 sm:py-3 sm:underline ${state}`}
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