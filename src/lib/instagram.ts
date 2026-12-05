import "server-only";
import type { PhotoCategory, PhotoItem } from "@/data/photography";

const REVALIDATE_SECONDS = 3600;
const MAX_POSTS = 500;
const LOCATION_LABEL = "Instagram @mach2.83";

// Checked in order; the first category with a matching keyword wins.
const CATEGORY_KEYWORDS: [PhotoCategory, string[]][] = [
  ["Birds", ["bird", "eagle", "raptor", "monal", "pheasant", "owl", "falcon", "hawk", "vulture", "sparrow", "feather", "avian"]],
  ["Wildlife", ["wildlife", "animal", "fauna", "tiger", "leopard", "deer", "bear", "wolf", "mammal", "cat"]],
  ["Topography", ["dhauladhar", "mountain", "ridge", "valley", "topography", "landscape", "snow"]],
];

const TITLE_KEYWORDS: [string, string[]][] = [
  ["Sukhoi Su-30MKI", ["su30", "su-30", "mki"]],
  ["Sukhoi Su-57 Felon", ["su57", "su-57", "felon"]],
  ["Boeing 737 MAX8", ["boeing", "737"]],
  ["Cessna 172 Skyhawk", ["cessna", "172"]],
  ["Mikoyan MiG-29", ["mig"]],
  ["Dassault Rafale", ["rafale"]],
  ["HAL Tejas LCA", ["tejas", "lca"]],
  ["Himalayan Golden Eagle", ["eagle", "raptor"]],
  ["Himalayan Monal", ["monal"]],
];

// Anchored to the start of a word, so "cat" won't match "location" but "su30" still matches "su30mki".
function hasKeyword(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => new RegExp(`\\b${kw}`, "i").test(text));
}

function parseCaption(caption: string): { category: PhotoCategory; title: string } {
  const category = CATEGORY_KEYWORDS.find(([, kws]) => hasKeyword(caption, kws))?.[0] ?? "Aviation";

  const knownTitle = TITLE_KEYWORDS.find(([, kws]) => hasKeyword(caption, kws))?.[0];
  const firstLine = caption.split("\n")[0].trim();
  const title =
    knownTitle ?? (firstLine ? (firstLine.length > 30 ? `${firstLine.slice(0, 30)}...` : firstLine) : "Instagram post");

  return { category, title };
}

function toPhotoItem(id: string, caption: string, permalink: string, imageUrl: string | undefined): PhotoItem {
  return {
    id,
    ...parseCaption(caption),
    location: LOCATION_LABEL,
    description: caption,
    instagramUrl: permalink,
    imageUrl,
  };
}

interface BeholdPost {
  id: string;
  caption?: string;
  permalink: string;
  mediaUrl?: string;
  sizes?: { medium?: { mediaUrl?: string } };
}

async function fetchFromBehold(feedUrl: string): Promise<PhotoItem[]> {
  const res = await fetch(feedUrl, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`Behold feed responded ${res.status}`);

  const data = await res.json();
  // Older Behold feeds return a bare array; newer ones wrap it in { posts }.
  const posts: BeholdPost[] = Array.isArray(data) ? data : data.posts ?? [];

  return posts.map((p) =>
    toPhotoItem(p.id, p.caption ?? "", p.permalink, p.sizes?.medium?.mediaUrl ?? p.mediaUrl)
  );
}

interface GraphMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
}

async function fetchFromGraphApi(accessToken: string): Promise<PhotoItem[]> {
  const items: GraphMedia[] = [];
  const params = new URLSearchParams({
    fields: "id,caption,media_type,media_url,permalink,thumbnail_url",
    limit: "100",
    access_token: accessToken,
  });
  let nextUrl: string | null = `https://graph.instagram.com/me/media?${params}`;

  while (nextUrl && items.length < MAX_POSTS) {
    const res: Response = await fetch(nextUrl, { next: { revalidate: REVALIDATE_SECONDS } });
    const json = await res.json();

    if (!res.ok) {
      // Code 190 = expired or invalid token. Long-lived tokens last 60 days.
      const hint = json?.error?.code === 190 ? " (token expired; generate a new INSTAGRAM_ACCESS_TOKEN)" : "";
      throw new Error(`Instagram Graph API responded ${res.status}${hint}: ${json?.error?.message ?? "unknown error"}`);
    }

    items.push(...(json.data ?? []));
    nextUrl = json.paging?.next ?? null;
  }

  return items.map((m) =>
    toPhotoItem(m.id, m.caption ?? "", m.permalink, m.media_type === "VIDEO" ? m.thumbnail_url ?? m.media_url : m.media_url)
  );
}

/**
 * Returns the latest Instagram posts, or an empty array if no source is configured or the
 * fetch fails. Responses are cached for an hour so visitors don't each hit Meta's API.
 */
export async function fetchInstagramPosts(): Promise<PhotoItem[]> {
  const beholdUrl = process.env.INSTAGRAM_BEHOLD_URL;
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  try {
    if (beholdUrl) return await fetchFromBehold(beholdUrl);
    if (accessToken) return await fetchFromGraphApi(accessToken);
  } catch (err) {
    console.error("[instagram]", err instanceof Error ? err.message : err);
  }
  return [];
}
