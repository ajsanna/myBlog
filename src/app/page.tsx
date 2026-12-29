import Link from "next/link";
import { PostCard } from "@/components/Cards";
import { getJson, photoUrl, type Photo, type Post } from "@/lib/api";

export default async function Home() {
  const posts = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const work = posts.filter((p) => p.feed === "engineering").slice(0, 3);
  const latest = posts.find((p) => p.feed === "weekend");
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold">Alex Sanna</h1>
        <p className="mt-3">
          I’m an iOS engineer at AllTrails. Outside of work I enjoy driving my Miata, making
          espresso, hiking, walking my dogs and working on computers.
        </p>
      </section>
      <section className="space-y-4">
        <Link href="/engineering" className="text-xl font-bold">During the Week →</Link>
        {work.map((p) => (
          <PostCard key={p.slug} post={p} photos={photos} />
        ))}
      </section>
      <section className="space-y-4">
        <Link href="/weekends" className="text-xl font-bold">In My Free Time →</Link>
        <div className="grid grid-cols-2 gap-3">
          {photos.slice(0, 4).map((p) => (
            <img key={p.key} src={photoUrl(p.key)} alt={p.alt} className="aspect-square w-full rounded-2xl object-cover" />
          ))}
        </div>
        {latest && <PostCard post={latest} photos={[]} />}
      </section>
    </div>
  );
}