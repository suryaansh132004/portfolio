"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { PHOTO_CATEGORIES } from "@/data/photography";
import { useInstagramPosts } from "@/hooks/useInstagramPosts";
import { InstagramEmbedCard } from "@/components/photography/InstagramEmbedCard";
import { FeedPlaceholder } from "@/components/photography/FeedPlaceholder";

const FILTERS = ["All", ...PHOTO_CATEGORIES] as const;
const GRID = "grid grid-cols-1 md:grid-cols-2 gap-6";

export function PhotographyGallery() {
  const { posts, status } = useInstagramPosts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<(typeof FILTERS)[number]>("All");

  const query = searchQuery.toLowerCase();
  const filteredPhotos = posts.filter(
    (photo) =>
      (selectedCategory === "All" || photo.category === selectedCategory) &&
      [photo.title, photo.location, photo.category].some((field) => field.toLowerCase().includes(query))
  );

  return (
    <>
      <div className="space-y-4 border-b border-[#232323] pb-6">
        <span className="text-xs text-[#6A9955]">{"// photography_gallery.md (Instagram Live)"}</span>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none font-mono text-xs">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`px-3 py-1 rounded transition-colors whitespace-nowrap border ${
                  selectedCategory === cat
                    ? "bg-[#4FA8E0]/10 text-[#4FA8E0] border-[#4FA8E0] font-semibold"
                    : "bg-[#141414] text-[#6A6A6A] border-[#232323] hover:text-[#CBD3CC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative shrink-0">
            <Search className="w-3.5 h-3.5 text-[#6A6A6A] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search photos"
              placeholder="Search optics & locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#141414] border border-[#232323] focus:border-[#4FA8E0] text-[#CBD3CC] text-xs rounded pl-8 pr-3 py-1 outline-none w-full sm:w-56 transition-colors font-mono"
            />
          </div>
        </div>
      </div>

      {status !== "ready" ? (
        <FeedPlaceholder status={status} skeletonCount={4} gridClassName={GRID} />
      ) : filteredPhotos.length === 0 ? (
        <p className="py-6 text-center text-[#6A6A6A] italic">No photos match your filters.</p>
      ) : (
        <div className={GRID}>
          {filteredPhotos.map((photo) => (
            <InstagramEmbedCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </>
  );
}
