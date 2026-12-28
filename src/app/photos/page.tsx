import { getJson } from "@/lib/api";

type Photo = { key: string; alt: string };

export default async function Photos() {
  const photos = await getJson<Photo[]>("/photos");
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p) => (
          <img
            key={p.key}
            src={`https://blog-api.ajsannablog.workers.dev/photos/${p.key}`}
            alt={p.alt}
            loading="lazy"
            className="aspect-square w-full rounded-2xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}