import Link from "next/link";
import { getJson, type Post } from "@/lib/api";

export default async function Home() {
  const posts = await getJson<Post[]>("/posts");
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Blog</h1>
	  <Link href="/photos">Photos →</Link>
      <ul className="mt-6 space-y-2">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/posts/${p.slug}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}