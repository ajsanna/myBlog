"use client";

import { useState, type ReactNode } from "react";

type Item = { key: string; tags: string[]; node: ReactNode };

export function TagFilter({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState("All");
  const tags = ["All", ...new Set(items.flatMap((i) => i.tags))];
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-x-2 sm:hidden">
        {tags.map((t) => (
          <button key={t} type="button" aria-pressed={selected === t} onClick={() => setSelected(t)} className="flex min-h-11 min-w-11 items-center justify-center">
            <span className={`rounded-full px-3 py-[5px] text-[13px] font-bold ${selected === t ? "bg-toolbar text-offwhite" : "bg-[#eeeadf]"}`}>
              {t}
            </span>
          </button>
        ))}
      </div>
      <div className="columns-1 gap-8 md:columns-2 lg:columns-3">
        {items
          .filter((i) => selected === "All" || i.tags.includes(selected))
          .map((i) => (
            <div key={i.key} className="scrap mb-6 break-inside-avoid pt-3">
              {i.node}
            </div>
          ))}
      </div>
    </div>
  );
}