import { ExternalLink } from "lucide-react";
import { INSTAGRAM_PROFILE } from "@/data/photography";
import type { FeedStatus } from "@/hooks/useInstagramPosts";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

/** Placeholder shown while the feed loads, or a fallback message if it can't be loaded. */
export function FeedPlaceholder({ status, skeletonCount, gridClassName }: {
  status: Exclude<FeedStatus, "ready">;
  skeletonCount: number;
  gridClassName: string;
}) {
  if (status === "loading") {
    return (
      <div className={gridClassName} aria-busy="true" aria-label="Loading Instagram posts">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <div key={i} className="aspect-square bg-[#141414] border border-[#232323] rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center font-mono text-xs text-[#6A6A6A] border border-dashed border-[#232323] rounded">
      <span className="text-[#6A9955]">{"// feed unavailable right now"}</span>
      <a
        href={INSTAGRAM_PROFILE.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[#E1306C] hover:underline"
      >
        <InstagramIcon className="w-3.5 h-3.5" />
        <span>see the photos on @{INSTAGRAM_PROFILE.username}</span>
        <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
}
