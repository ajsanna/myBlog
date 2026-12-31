"use client";

import { useRef, useState } from "react";
import { photoUrl, type Photo } from "@/lib/api";

const arrow = "flex h-11 w-11 items-center justify-center rounded-full text-xl disabled:opacity-30";

export function Carousel({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const step = () => {
    const first = track.current?.firstElementChild;
    return first ? first.clientWidth + 12 : 1;
  };

  const go = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: "smooth" });

  return (
    <div className="mt-4">
      <div
        ref={track}
        onScroll={(e) => setIndex(Math.min(photos.length - 1, Math.round(e.currentTarget.scrollLeft / step())))}
        tabIndex={many ? 0 : undefined}
        role="region"
        aria-label="Post photos"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto p-1 scroll-px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p) => (
          <figure
            key={p.key}
            className={`shrink-0 snap-start bg-offwhite px-2.5 pt-2.5 pb-2 shadow-[0_1px_4px_rgba(38,51,42,0.2)] ${many ? "w-[88%]" : "w-full"}`}
          >
            <img src={photoUrl(p.key)} alt={p.alt} loading="lazy" className="aspect-[6/5] w-full object-cover" />
            {p.alt && <figcaption className="pt-2 text-sm text-muted">{p.alt}</figcaption>}
          </figure>
        ))}
      </div>

      {many && (
        <div className="mt-2 flex items-center justify-between">
          <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => go(index - 1)} className={arrow}>
            ‹
          </button>
          <div className="flex flex-col items-center gap-1">
            <div aria-hidden="true" className="flex flex-wrap justify-center gap-1.5">
              {photos.map((p, i) => (
                <span key={p.key} className={`h-2 w-2 rounded-full ${i === index ? "bg-toolbar" : "bg-[#b9c2ad]"}`} />
              ))}
            </div>
            <span className="text-xs text-muted">{index + 1} / {photos.length}</span>
          </div>
          <button type="button" aria-label="Next photo" disabled={index === photos.length - 1} onClick={() => go(index + 1)} className={arrow}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}