import { PostCard } from "@/components/Cards";
import { getJson, type Photo, type Post } from "@/lib/api";

export default async function Engineering() {
  const all = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const posts = all.filter((p) => p.feed === "engineering");
  const projects = posts.filter((p) => p.type === "project").sort((a, b) => a.sort_order - b.sort_order);
  const articles = posts.filter((p) => p.type === "article");
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">During the Week</h1>
      {[...projects, ...articles].map((p) => (
        <PostCard key={p.slug} post={p} photos={photos} />
      ))}
    </div>
  );
}