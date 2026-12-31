"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    href: "/engineering",
    text: "During the Week",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </>
    ),
  },
  {
    href: "/weekends",
    text: "In My Free Time",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
      </>
    ),
  },
  {
    href: "/photos",
    text: "Photos",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9.5" r="1.5" />
        <path d="M21 16l-5-5-9 9" />
      </>
    ),
  },
];

export function Toolbar() {
  const path = usePathname();
  return (
    <header className="bg-toolbar text-offwhite max-sm:sticky max-sm:top-0 max-sm:z-20">
      <div className="mx-auto flex items-center justify-between gap-3 px-4 py-2 sm:box-content sm:max-w-[1080px] sm:flex-wrap sm:px-6 sm:py-5">
        <Link href="/" className="inline-flex min-h-11 items-center text-xl font-bold tracking-[-0.02em] sm:text-2xl sm:underline">
          Alex Sanna
        </Link>
        <nav className="flex gap-1 sm:flex-wrap sm:gap-x-7">
          {links.map(({ href, text, icon }) => {
            const active = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-label={text}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 min-w-11 items-center justify-center border-b-[3px] font-bold sm:px-1 sm:py-3 sm:underline ${active ? "border-underline" : "border-transparent"}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-6 w-6 sm:hidden"
                >
                  {icon}
                </svg>
                <span className="hidden sm:inline">{text}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}