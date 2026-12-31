import { Gallery } from "@/components/Gallery";
import { getJson, type Photo } from "@/lib/api";

export default async function Photos() {
  const photos = await getJson<Photo[]>("/photos");
  return (
    <>
      <h1 className="sr-only">Photos</h1>
      <Gallery photos={photos} />
    </>
  );
}