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
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-6 whitespace-pre-wrap">{post.body}</p>
    </main>
  );
}