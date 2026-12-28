import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getJson, type Post } from "@/lib/api";

type Photo = { key: string; alt: string; created_at: string };

const day = (s: string) =>
  new Date(`${s.replace(" ", "T")}Z`).toLocaleDateString("en-US", {
    dateStyle: "medium",
    timeZone: "America/Los_Angeles",
  });

export default async function Home() {
  const list = await getJson<Post[]>("/posts");
  const posts = await Promise.all(list.map((p) => getJson<Post>(`/posts/${p.slug}`)));
  const photos = await getJson<Photo[]>("/photos");
  const feed = [
    ...posts.map((post) => ({ date: post.created_at, post, photo: null })),
    ...photos.map((photo) => ({ date: photo.created_at, post: null, photo })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-6">
      {feed.map(({ date, post, photo }) => (
        <article key={post?.slug ?? photo?.key} className="overflow-hidden rounded-3xl bg-white shadow-sm">
          {photo && (
            <img
              src={`https://blog-api.ajsannablog.workers.dev/photos/${photo.key}`}
              alt={photo.alt}
              loading="lazy"
              className="w-full"
            />
          )}
          <div className="p-6">
            <p className="text-xs opacity-60">{day(date)}</p>
            {photo && <p className="mt-1">{photo.alt}</p>}
            {post && (
              <div className="prose mt-2">
                <h2>
                  <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                </h2>
                <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}