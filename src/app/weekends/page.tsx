import { PhotoCard, PostCard } from "@/components/Cards";
import { getJson, type Photo, type Post } from "@/lib/api";

export default async function Weekends() {
  const posts = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const feed = [
    ...posts
      .filter((p) => p.feed === "weekend")
      .map((p) => ({ date: p.date, node: <PostCard key={p.slug} post={p} photos={photos} /> })),
    ...photos
      .filter((p) => !p.post_slug)
      .map((p) => ({ date: p.created_at, node: <PhotoCard key={p.key} photo={p} /> })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">In My Free Time</h1>
      {feed.map((item) => item.node)}
    </div>
  );
}