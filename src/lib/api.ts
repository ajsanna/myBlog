const API_URL = "https://blog-api.ajsannablog.workers.dev";

export type Post = { slug: string; title: string; body: string; created_at: string };

export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error ${res.status} for ${path}`);
  return res.json();
}

export type Photo = { key: string; alt: string; created_at: string; post_slug: string | null };
export const photoUrl = (key: string) => `${API_URL}/photos/${key}`;