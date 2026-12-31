import { Caveat } from "next/font/google";
import Link from "next/link";
import { day } from "@/components/Cards";
import { attachedTo, photoUrl, type Photo, type Post } from "@/lib/api";

const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

const colors = ["bg-[#e3e8dc]", "bg-[#e4eae8]", "bg-[#eeeadf]"];
const tilts = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2"];
const h2 = "font-bold leading-[1.2] tracking-[-0.02em]";

export function DuringTheWeek({ projects, photos }: { projects: Post[]; photos: Photo[] }) {
  return (
    <section className="flex min-w-0 flex-col gap-7 rounded-3xl bg-toolbar px-4 py-6 sm:px-8 sm:py-10">
      <div>
        <h2 className={`${h2} text-[34px] text-offwhite`}>
          <Link href="/engineering" className="inline-flex min-h-11 items-center gap-3 hover:underline focus-visible:outline-offwhite">
            During the Week <span aria-hidden="true">→</span>
          </Link>
        </h2>
        <p className="mt-2 text-[17px] text-[#e3e8dc]">iOS engineering, design and product work.</p>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label="Latest projects"
        className="flex gap-3.5 overflow-x-auto pb-2 focus-visible:outline-offwhite sm:grid sm:grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] sm:gap-5 sm:pb-0"
      >
        {projects.map((p, i) => {
          const cover = attachedTo(photos, p.slug)[0];
          const tags = p.tags.split(",").map((t) => t.trim()).filter(Boolean);
          return (
            <article key={p.slug} className="relative flex w-[260px] shrink-0 flex-col gap-3 rounded-[14px] bg-offwhite p-4 sm:w-auto">
              {cover ? (
                <img src={photoUrl(cover.key)} alt={cover.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              ) : (
                <div className={`flex aspect-[4/3] items-center justify-center p-2 text-center text-[15px] ${colors[i % colors.length]}`}>
                  {p.title}
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-[#d5dacb] pb-2 text-[13px]">
                <span className="font-bold tracking-wide text-accent uppercase">{p.label}</span>
                <time dateTime={p.date} className="ml-auto text-muted">{day(p.date)}</time>
              </div>
              <h3 className="text-[21px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">
                <Link href={`/posts/${p.slug}`} className="after:absolute after:inset-0 hover:underline">
                  {p.title}
                </Link>
              </h3>
              {p.summary && <p className="text-[15px] text-muted">{p.summary}</p>}
              {tags.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li key={t} className="rounded-full bg-[#e3e8dc] px-3 py-[5px] text-[13px] font-bold">{t}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function FreeTime({ photos, latestTitle }: { photos: Photo[]; latestTitle?: string }) {
  return (
    <section className={`${hand.variable} paper flex flex-col gap-8 rounded-3xl px-4 py-6 sm:px-8 sm:py-10`}>
      <div>
        <h2 className={`${h2} text-[28px] text-ink sm:text-[34px]`}>
          <Link href="/weekends" className="inline-flex min-h-11 items-center gap-3 hover:text-accent">
            In My Free Time <span aria-hidden="true">→</span>
          </Link>
        </h2>
        <p className="mt-2 text-lg text-muted">A few things that fill the weekends.</p>
      </div>
      <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] sm:gap-7">
        {photos.map((p, i) => (
          <div key={p.key} className="scrap min-w-0 pt-3">
            <figure className={`bg-[#fffdf8] px-3.5 pt-3.5 pb-2 shadow-[0_6px_18px_rgba(38,51,42,0.16)] transition-[rotate] hover:rotate-0 ${tilts[i % tilts.length]}`}>
              <img src={photoUrl(p.key)} alt={p.alt} loading="lazy" className="aspect-[6/5] w-full object-cover" />
              <figcaption className="hand min-h-9 pt-2 pb-1 break-words text-muted">{p.alt}</figcaption>
            </figure>
          </div>
        ))}
      </div>
      <Link href="/weekends" className="flex flex-col gap-3 rounded-[14px] bg-[#fffdf8] px-6 py-[22px] shadow-[0_6px_18px_rgba(38,51,42,0.12)] sm:flex-row sm:flex-wrap sm:justify-between">
        {latestTitle && (
          <span>
            <strong>Latest post</strong> · {latestTitle}
          </span>
        )}
        <strong className="sm:ml-auto">Read the feed →</strong>
      </Link>
    </section>
  );
}