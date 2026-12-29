import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { photoUrl, type Photo, type Post } from "@/lib/api";

export const day = (s: string) =>
  new Date(s.length === 10 ? `${s}T12:00:00` : `${s.replace(" ", "T")}Z`).toLocaleDateString(
    "en-US",
    { dateStyle: "medium", timeZone: "America/Los_Angeles" },
  );

const card = "overflow-hidden rounded-3xl bg-white p-6 shadow-sm";

export function PostCard({ post, photos }: { post: Post; photos: Photo[] }) {
  const attached = photos.filter((p) => p.post_slug === post.slug);
  const project = post.type === "project";
  const shown = project ? attached.slice(0, 1) : attached;
  return (
    <article className={card}>
      <p className="text-xs opacity-60">{[day(post.date), post.label].filter(Boolean).join(" · ")}</p>
      <h2 className="mt-1 text-xl font-bold">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      <div className="prose mt-2">
        {project ? <p>{post.summary}</p> : <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>}
      </div>
      {shown.map((p) => (
        <img key={p.key} src={photoUrl(p.key)} alt={p.alt} loading="lazy" className="mt-4 w-full rounded-2xl" />
      ))}
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        {post.tags.split(",").map((t) => t.trim()).filter(Boolean).map((t) => (
          <span key={t} className="rounded-full bg-sage px-3 py-1">{t}</span>
        ))}
      </div>
    </article>
  );
}

export function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <article className={card}>
      <p className="text-xs opacity-60">{day(photo.created_at)}</p>
      <p className="mt-1">{photo.alt}</p>
      <img src={photoUrl(photo.key)} alt={photo.alt} loading="lazy" className="mt-4 w-full rounded-2xl" />
    </article>
  );
}