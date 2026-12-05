"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Globe } from "lucide-react";
import { INSTAGRAM_PROFILE } from "@/data/photography";
import { useInstagramPosts } from "@/hooks/useInstagramPosts";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { FeedPlaceholder } from "@/components/photography/FeedPlaceholder";

const GRID = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3";
const TEASER_COUNT = 9;

export function PhotographySection() {
  const { posts, status } = useInstagramPosts();

  return (
    <section id="photography" className="space-y-4 pt-2 pb-8 border-b border-[#232323]">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
          <span>{"// photography.md (Instagram Linked)"}</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://mach283.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#4FA8E0] hover:underline bg-[#4FA8E0]/10 border border-[#4FA8E0]/30 px-2.5 py-1 rounded transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>website</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href={INSTAGRAM_PROFILE.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#E1306C] hover:underline bg-[#E1306C]/10 border border-[#E1306C]/30 px-2.5 py-1 rounded transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>@{INSTAGRAM_PROFILE.username}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="bg-[#0E0E0E] border border-[#232323] p-5 rounded space-y-5 font-sans">
        {status !== "ready" ? (
          <FeedPlaceholder status={status} skeletonCount={TEASER_COUNT} gridClassName={GRID} />
        ) : (
          <div className={GRID}>
            {posts.slice(0, TEASER_COUNT).map((photo, index) => (
              <a
                key={photo.id}
                href={photo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-video sm:aspect-square bg-[#141414] border border-[#232323] rounded overflow-hidden flex flex-col justify-between p-3 hover:border-[#E1306C] transition-all hover:scale-[1.01]"
              >
                {photo.imageUrl && (
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                )}

                <div className="flex items-center justify-between z-20">
                  <span className="text-[10px] font-mono text-[#F2B705] bg-[#000000]/80 px-2 py-0.5 rounded border border-[#232323]">
                    {(index + 1).toString().padStart(2, "0")} / {photo.category}
                  </span>
                  <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C] group-hover:scale-110 transition-transform" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <p className="relative z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] font-mono text-[#EDEEE9] truncate">
                  {photo.title}
                </p>
              </a>
            ))}
          </div>
        )}

        <div className="flex justify-end pt-3 border-t border-[#1a1a1a] font-mono text-xs">
          <Link href="/photography" className="text-[#4FA8E0] hover:underline flex items-center gap-1 text-xs">
            <span>View instagram gallery</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
