import Link from "next/link";
import { getJson } from "@/lib/api";

type Photo = { key: string; alt: string };

export default async function Photos() {
  const photos = await getJson<Photo[]>("/photos");
  return (
    <main className="mx-auto max-w-4xl p-6">
      <Link href="/">← Home</Link>
      <h1 className="mt-4 text-3xl font-bold">Photos</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p) => (
          <img
            key={p.key}
            src={`https://blog-api.ajsannablog.workers.dev/photos/${p.key}`}
            alt={p.alt}
            loading="lazy"
            className="aspect-square w-full rounded object-cover"
          />
        ))}
      </div>
    </main>
  );
}