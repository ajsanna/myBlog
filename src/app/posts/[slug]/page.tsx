import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getJson, photoUrl, type Photo, type Post } from "@/lib/api";

export async function generateStaticParams() {
  const posts = await getJson<Post[]>("/posts");
  return posts.map(({ slug }) => ({ slug }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getJson<Post>(`/posts/${slug}`);
  const photos = await getJson<Photo[]>("/photos");
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <article className="prose">
        <h1>{post.title}</h1>
        <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>
        {photos
          .filter((p) => p.post_slug === post.slug)
          .map((p) => (
            <img
              key={p.key}
              src={photoUrl(p.key)}
              alt={p.alt}
              loading="lazy"
              className="rounded-2xl"
            />
          ))}
      </article>
    </div>
  );
}