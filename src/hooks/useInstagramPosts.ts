"use client";

import { useEffect, useState } from "react";
import type { PhotoItem } from "@/data/photography";

export type FeedStatus = "loading" | "ready" | "unavailable";

/** Loads posts from /api/instagram. "unavailable" covers both errors and an empty feed. */
export function useInstagramPosts() {
  const [posts, setPosts] = useState<PhotoItem[]>([]);
  const [status, setStatus] = useState<FeedStatus>("loading");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/instagram", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { posts?: PhotoItem[] }) => {
        const list = data.posts ?? [];
        setPosts(list);
        setStatus(list.length > 0 ? "ready" : "unavailable");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("unavailable");
      });

    return () => controller.abort();
  }, []);

  return { posts, status };
}
