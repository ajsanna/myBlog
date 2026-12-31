import { Hero } from "@/components/Hero";
import { DuringTheWeek, FreeTime } from "@/components/HomeSections";
import { getJson, type Photo, type Post } from "@/lib/api";

export default async function Home() {
  const posts = await getJson<Post[]>("/posts");
  const photos = await getJson<Photo[]>("/photos");
  const projects = posts
    .filter((p) => p.feed === "engineering" && p.type === "project")
    .sort((a, b) => a.sort_order - b.sort_order)
    .slice(0, 3);
  const latest = posts.find((p) => p.feed === "weekend");
  return (
    <>
      <Hero />
      <div className="mx-auto box-content flex max-w-[1080px] flex-col gap-10 px-4 pt-10 pb-7 leading-[1.65] sm:gap-16 sm:px-6 sm:pt-0 sm:pb-16">
        <DuringTheWeek projects={projects} photos={photos} />
        <FreeTime photos={photos.slice(0, 4)} latestTitle={latest?.title} />
      </div>
    </>
  );
}