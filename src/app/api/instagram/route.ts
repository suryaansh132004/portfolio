import { NextResponse } from "next/server";
import { fetchInstagramPosts } from "@/lib/instagram";

// Cache the whole response for an hour; the underlying fetches are cached too.
export const revalidate = 3600;

export async function GET() {
  const posts = await fetchInstagramPosts();
  return NextResponse.json({ posts });
}
