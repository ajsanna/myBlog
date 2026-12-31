"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { photoUrl, type Photo } from "@/lib/api";

const limit = () => (window.innerWidth < 640 ? 7 : 12);

export function Gallery({ photos }: { photos: Photo[] }) {
  const [cols, setCols] = useState(3);
  const [max, setMax] = useState(7);
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const current = useRef(3);
  const before = useRef<{ rects: DOMRect[]; anchor: number } | null>(null);

  const zoomTo = useCallback((next: number, x = window.innerWidth / 2, y = window.innerHeight / 2) => {
    const n = Math.max(1, Math.min(next, limit()));
    if (!grid.current || n === current.current) return;
    const tiles = Array.from(grid.current.children);
    const hit = document.elementFromPoint(x, y)?.closest("button");
    before.current = {
      rects: tiles.map((t) => t.getBoundingClientRect()),
      anchor: hit ? tiles.indexOf(hit) : -1,
    };
    current.current = n;
    setCols(n);
  }, []);

  useEffect(() => {
    setMax(limit());
    if (window.innerWidth >= 640) zoomTo(5);
  }, [zoomTo]);

  // Glide each photo from its old spot to its new one
  useLayoutEffect(() => {
    const old = before.current;
    if (!old || !grid.current) return;
    const tiles = Array.from(grid.current.children) as HTMLElement[];
    if (old.anchor >= 0) {
      window.scrollBy(0, tiles[old.anchor].getBoundingClientRect().top - old.rects[old.anchor].top);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    tiles.forEach((tile, i) => {
      const a = old.rects[i];
      const b = tile.getBoundingClientRect();
      const seen = (r: DOMRect) => r.bottom > 0 && r.top < window.innerHeight;
      if (!a || (!seen(a) && !seen(b))) return;
      const zoom = b.width / tile.offsetWidth || 1;
      tile.animate(
        [
          { transform: `translate(${(a.left - b.left) / zoom}px, ${(a.top - b.top) / zoom}px) scale(${a.width / b.width}, ${a.height / b.height})` },
          { transform: "none" },
        ],
        { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    });
  }, [cols]);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    let pinch = 0;
    let wheel = 0;
    let scale = 1;
    const step = (dir: number, x: number, y: number) => zoomTo(current.current + dir, x, y);
    const gap = ([a, b]: TouchList | Touch[]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

    const touchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) pinch = gap(e.touches);
    };
    const touchMove = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !pinch) return;
      e.preventDefault();
      const d = gap(e.touches);
      if (d / pinch < 1.25 && d / pinch > 0.8) return;
      const [a, b] = [e.touches[0], e.touches[1]];
      step(d > pinch ? -1 : 1, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
      pinch = d;
    };
    const touchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) pinch = 0;
    };
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      wheel += e.deltaY;
      if (Math.abs(wheel) < 30) return;
      step(Math.sign(wheel), e.clientX, e.clientY);
      wheel = 0;
    };
    // Safari trackpad pinch
    const gesture = (e: Event) => {
      e.preventDefault();
      const g = e as Event & { scale: number; clientX: number; clientY: number };
      if (e.type === "gesturestart") scale = 1;
      if (pinch || (g.scale / scale < 1.25 && g.scale / scale > 0.8)) return;
      step(g.scale > scale ? -1 : 1, g.clientX, g.clientY);
      scale = g.scale;
    };

    el.addEventListener("touchstart", touchStart);
    el.addEventListener("touchmove", touchMove, { passive: false });
    el.addEventListener("touchend", touchEnd);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("gesturestart", gesture);
    el.addEventListener("gesturechange", gesture);
    return () => {
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("touchmove", touchMove);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("gesturestart", gesture);
      el.removeEventListener("gesturechange", gesture);
    };
  }, [zoomTo]);

  return (
    <div className="pb-4">
      <div
        ref={grid}
        className={`grid min-h-[60vh] touch-pan-y content-start ${cols === 1 ? "mx-auto max-w-2xl" : ""}`}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: cols > 6 ? 1 : 3 }}
      >
        {photos.map((p, i) => (
          <button key={p.key} type="button" onClick={() => setOpen(i)} aria-label={p.alt || `Open photo ${i + 1}`} className="aspect-square origin-top-left cursor-pointer overflow-hidden">
            <img src={photoUrl(p.key)} alt="" loading="lazy" draggable={false} className={`h-full w-full ${cols === 1 ? "object-contain" : "object-cover"}`} />
          </button>
        ))}
      </div>

      <div className="sticky bottom-4 z-10 mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-toolbar/90 px-2 text-offwhite shadow-lg backdrop-blur">
        <button type="button" aria-label="Zoom out" onClick={() => zoomTo(cols + 1)} className="h-11 w-11 text-2xl">−</button>
        <input type="range" aria-label="Photo size" min={1} max={max} value={max + 1 - cols} onChange={(e) => zoomTo(max + 1 - Number(e.target.value))} className="w-36 accent-[#fafaf4]" />
        <button type="button" aria-label="Zoom in" onClick={() => zoomTo(cols - 1)} className="h-11 w-11 text-2xl">+</button>
      </div>

      {open !== null && <Viewer photos={photos} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Viewer({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);

  useEffect(() => {
    dialog.current?.showModal();
    if (track.current) track.current.scrollLeft = start * track.current.clientWidth;
  }, [start]);

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Photo viewer"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black p-0 text-white"
    >
      <div
        ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {photos.map((p) => (
          <figure key={p.key} className="flex h-full w-full shrink-0 snap-center flex-col items-center justify-center gap-3 p-4 py-16">
            <img src={photoUrl(p.key)} alt={p.alt} loading="lazy" className="min-h-0 max-w-full flex-1 object-contain" />
            {p.alt && <figcaption>{p.alt}</figcaption>}
          </figure>
        ))}
      </div>
      <p className="absolute top-4 left-4">{index + 1} / {photos.length}</p>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="absolute top-2 right-2 h-11 w-11 text-2xl">✕</button>
    </dialog>
  );
}