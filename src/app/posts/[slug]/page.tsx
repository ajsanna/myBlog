import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getJson, type Post } from "@/lib/api";

export async function generateStaticParams() {
  const posts = await getJson<Post[]>("/posts");
  return posts.map(({ slug }) => ({ slug }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getJson<Post>(`/posts/${slug}`);
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/">← All posts</Link>
      <article className="prose dark:prose-invert mt-6">
        <h1>{post.title}</h1>
        <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>
      </article>
    </main>
  );
}