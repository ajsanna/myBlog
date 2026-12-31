import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { attachedTo, photoUrl, type Photo, type Post } from "@/lib/api";
import { Carousel } from "@/components/Carousel";

export const day = (s: string) =>
  new Date(s.length === 10 ? `${s}T12:00:00` : `${s.replace(" ", "T")}Z`).toLocaleDateString(
    "en-US",
    { dateStyle: "medium", timeZone: "America/Los_Angeles" },
  );

const card =
  "overflow-hidden rounded-3xl bg-white p-6 shadow-sm max-sm:rounded-[18px] max-sm:bg-offwhite max-sm:p-[18px] max-sm:shadow-[0_4px_18px_rgba(39,48,42,0.08)]";
const meta = "text-xs opacity-60 max-sm:text-[15px] max-sm:font-bold max-sm:text-accent max-sm:opacity-100";
const polaroid =
  "mt-4 max-sm:bg-offwhite max-sm:px-3.5 max-sm:pt-3.5 max-sm:pb-2 max-sm:shadow-[0_8px_24px_rgba(38,51,42,0.15)]";
const image = "w-full rounded-2xl max-sm:aspect-[6/5] max-sm:rounded-none max-sm:object-cover";
const caption = "pt-2.5 pb-1 text-sm text-muted sm:hidden";

export function PostCard({ post, photos }: { post: Post; photos: Photo[] }) {
  const attached = attachedTo(photos, post.slug);
  const project = post.type === "project";
  const shown = project ? attached.slice(0, 1) : attached;
  const tags = post.tags.split(",").map((t) => t.trim()).filter(Boolean);
  return (
    <article className={card}>
      <p className={meta}>{[day(post.date), post.label].filter(Boolean).join(" · ")}</p>
      <h2 className="mt-1 text-xl font-bold leading-[1.2] tracking-[-0.02em] max-sm:mt-3 max-sm:text-2xl">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <div className="prose mt-2 max-sm:text-[17px] max-sm:[--tw-prose-body:#55604f]">
        {project ? <p>{post.summary}</p> : <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>}
      </div>
      {post.feed === "weekend" && shown.length > 0 ? (
  <Carousel photos={shown} />
) : (
  shown.map((p, i) => (
    <figure key={p.key} className={`${polaroid} ${i % 2 ? "max-sm:rotate-1" : "max-sm:-rotate-1"}`}>
      <img src={photoUrl(p.key)} alt={p.alt} loading="lazy" className={image} />
      {p.alt && <figcaption className={caption}>{p.alt}</figcaption>}
    </figure>
  ))
)}
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 text-xs max-sm:text-[13px] max-sm:font-bold">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-sage px-3 py-1">{t}</span>
          ))}
        </div>
      )}
    </article>
  );
}

export function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <article className={card}>
      <p className={meta}>{day(photo.created_at)}</p>
      <p className="mt-1 sm:block max-sm:hidden">{photo.alt}</p>
      <figure className={`${polaroid} max-sm:-rotate-1`}>
        <img src={photoUrl(photo.key)} alt={photo.alt} loading="lazy" className={image} />
        {photo.alt && <figcaption className={caption}>{photo.alt}</figcaption>}
      </figure>
    </article>
  );
}