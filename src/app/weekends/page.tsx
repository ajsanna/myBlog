import Link from "next/link";
import { PhotoCard, PostCard } from "@/components/Cards";
import { TagFilter } from "@/components/TagFilter";
import { getJson, type Photo, type Post } from "@/lib/api";
import { Caveat } from "next/font/google";

const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

export default async function Weekends() {
  const posts = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const items = [
    ...posts
      .filter((p) => p.feed === "weekend")
      .map((p) => ({
        date: p.date,
        key: p.slug,
        tags: p.tags.split(",").map((t) => t.trim()).filter(Boolean),
        node: <PostCard key={p.slug} post={p} photos={photos} />,
      })),
    ...photos
      .filter((p) => !p.post_slug)
      .map((p) => ({ date: p.created_at, key: p.key, tags: [] as string[], node: <PhotoCard key={p.key} photo={p} /> })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className={`${hand.variable} scrapbook mx-auto box-content flex max-w-[1080px] flex-col gap-4 px-4 py-7 leading-[1.65] sm:px-6 sm:py-10`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-3xl">In My Free Time</h1>
        <Link href="/photos" className="inline-flex min-h-11 items-center font-bold underline">
          All photos →
        </Link>
      </div>
      <p className="text-xl text-muted sm:hidden">Everything I’ve posted, newest first.</p>
      <TagFilter items={items} />
    </div>
  );
}