import Link from "next/link";
import { PostCard } from "@/components/Cards";
import { attachedTo, getJson, photoUrl, type Photo, type Post } from "@/lib/api";

const colors = ["bg-[#e3e8dc]", "bg-[#e4eae8]", "bg-[#eeeadf]"];

export default async function Engineering() {
  const all = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const posts = all.filter((p) => p.feed === "engineering");
  const projects = posts.filter((p) => p.type === "project").sort((a, b) => a.sort_order - b.sort_order);
  const articles = posts.filter((p) => p.type === "article");
  return (
    <div className="mx-auto box-content max-w-[1080px] px-4 py-7 leading-[1.65] sm:px-6 sm:py-12">
      <h1 className="text-[34px] font-bold leading-[1.2] tracking-[-0.02em]">During the Week</h1>
      <p className="mt-4 text-xl text-muted">Selected projects and experience.</p>

      <div className="mt-8 flex flex-col gap-12">
        {projects.map((p, i) => {
          const cover = attachedTo(photos, p.slug)[0];
          return (
            <article key={p.slug} className="flex flex-col gap-10 sm:flex-row-reverse sm:items-center sm:gap-8">
              <div className="min-w-0 sm:flex-1">
                {cover ? (
                  <img src={photoUrl(cover.key)} alt={cover.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <div className={`flex aspect-[4/3] items-center justify-center p-4 text-center ${colors[i % colors.length]}`}>
                    {p.title}
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-2.5 sm:flex-1">
                {p.label && <p className="text-[15px] font-bold text-accent">{p.label}</p>}
                <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.02em]">
                  <Link href={`/posts/${p.slug}`}>{p.title}</Link>
                </h2>
                {p.summary && <p className="text-lg text-muted">{p.summary}</p>}
              </div>
            </article>
          );
        })}
      </div>

      {articles.length > 0 && (
        <section className="mx-auto mt-12 flex max-w-xl flex-col gap-8">
          <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.02em]">Writing</h2>
          {articles.map((p) => (
            <PostCard key={p.slug} post={p} photos={photos} />
          ))}
        </section>
      )}
    </div>
  );
}