import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { day } from "@/components/Cards";
import { attachedTo, getJson, photoUrl, type Photo, type Post } from "@/lib/api";

const colors = ["bg-[#e3e8dc]", "bg-[#e4eae8]", "bg-[#eeeadf]"];
const h2 = "text-2xl font-bold leading-[1.2] tracking-[-0.02em]";
const button = "inline-flex min-h-11 items-center rounded-full border border-offwhite px-5 font-bold focus-visible:outline-offwhite";

function Cover({ post, photos, i }: { post: Post; photos: Photo[]; i: number }) {
  const cover = attachedTo(photos, post.slug)[0];
  return cover ? (
    <img src={photoUrl(cover.key)} alt={cover.alt} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
  ) : (
    <div className={`flex aspect-[4/3] w-full items-center justify-center rounded-lg p-3 text-center ${colors[i % colors.length]}`}>
      {post.title}
    </div>
  );
}

function Byline({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap justify-between gap-x-3 border-b border-[#d5dacb] pb-2 text-[13px]">
      <span className="font-bold tracking-wide text-accent uppercase">{post.label}</span>
      <time dateTime={post.date} className="ml-auto text-muted">{day(post.date)}</time>
    </p>
  );
}

function Tags({ tags }: { tags: string }) {
  const list = tags.split(",").map((t) => t.trim()).filter(Boolean);
  return list.length === 0 ? null : (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="rounded-full bg-[#e3e8dc] px-3 py-[5px] text-[13px] font-bold">{t}</li>
      ))}
    </ul>
  );
}

function Title({ post, className }: { post: Post; className: string }) {
  return (
    <h3 className={`font-bold leading-[1.2] tracking-[-0.02em] ${className}`}>
      <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline">
        {post.title}
      </Link>
    </h3>
  );
}

const card = "group relative bg-offwhite shadow-[0_4px_18px_rgba(39,48,42,0.08)] transition-shadow hover:shadow-[0_10px_28px_rgba(39,48,42,0.16)]";

export default async function Engineering() {
  const all = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const posts = all.filter((p) => p.feed === "engineering");
  const [featured, ...projects] = posts.filter((p) => p.type === "project");
  const articles = posts.filter((p) => p.type === "article");
  const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto box-content flex max-w-[1080px] flex-col gap-10 px-4 py-7 leading-[1.65] sm:gap-14 sm:px-6 sm:py-10">
      <h1 className="sr-only">During the Week</h1>

      <header className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-toolbar px-5 py-7 text-offwhite sm:px-8">
        <div>
          <p className="text-2xl font-bold leading-[1.2] tracking-[-0.02em] sm:text-[30px]">iOS engineer at AllTrails</p>
          <p className="mt-2 text-[#e3e8dc]">Selected engineering, design and product work.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {hasResume && (
            <a href={`${base}/resume.pdf`} className={`${button} bg-offwhite text-ink`}>Résumé (PDF)</a>
          )}
          <a href="https://github.com/ajsanna" className={button}>GitHub</a>
          <a href="https://www.linkedin.com/in/alexander-sanna" className={button}>LinkedIn</a>
        </div>
      </header>

      {featured && (
  <section className="flex flex-col gap-5">
    <h2 className={h2}>Featured</h2>
    <article className={`${card} grid items-center gap-5 rounded-[14px] p-4 sm:grid-cols-[2fr_3fr] sm:gap-7`}>
      <Cover post={featured} photos={photos} i={0} />
      <div className="flex min-w-0 flex-col gap-3 sm:pr-3">
        <Byline post={featured} />
        <Title post={featured} className="text-[26px]" />
        {featured.summary && <p className="text-muted">{featured.summary}</p>}
        <Tags tags={featured.tags} />
      </div>
    </article>
  </section>
)}

      {projects.length > 0 && (
        <section className="flex flex-col gap-5">
          <h2 className={h2}>More projects</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article key={p.slug} className={`${card} flex flex-col gap-3 rounded-[14px] p-4`}>
                <Cover post={p} photos={photos} i={i + 1} />
                <Byline post={p} />
                <Title post={p} className="text-[21px]" />
                {p.summary && <p className="text-[15px] text-muted">{p.summary}</p>}
                <Tags tags={p.tags} />
              </article>
            ))}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="flex flex-col gap-5">
          <h2 className={h2}>Writing</h2>
          {articles.map((p, i) => (
            <article key={p.slug} className={`${card} flex items-center gap-4 rounded-[14px] p-4 sm:gap-6`}>
              <div className="w-24 shrink-0 text-xs sm:w-44">
                <Cover post={p} photos={photos} i={i} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <Byline post={p} />
                <Title post={p} className="text-xl" />
                {p.summary && <p className="text-[15px] text-muted">{p.summary}</p>}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}