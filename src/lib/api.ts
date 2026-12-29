const API_URL = "https://blog-api.ajsannablog.workers.dev";

export type Post = {
  slug: string;
  title: string;
  body: string;
  created_at: string;
  date: string;
  feed: "engineering" | "weekend";
  type: "article" | "project";
  summary: string;
  label: string;
  tags: string;
  sort_order: number;
};

export type Photo = {
  key: string;
  alt: string;
  created_at: string;
  post_slug: string | null;
  position: number;
};

export const photoUrl = (key: string) => `${API_URL}/photos/${key}`;

export const attachedTo = (photos: Photo[], slug: string) =>
  photos.filter((p) => p.post_slug === slug).sort((a, b) => a.position - b.position);

export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error ${res.status} for ${path}`);
  return res.json();
}