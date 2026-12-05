import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Globe } from "lucide-react";
import { IDEShell } from "@/components/ide/IDEShell";
import { INSTAGRAM_PROFILE } from "@/data/photography";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { PhotographyGallery } from "@/components/photography/PhotographyGallery";

export const metadata: Metadata = {
  title: "Photography | Suryaansh Guleria",
  description: "Aviation, wildlife and Himalayan landscape photography by Suryaansh Guleria (@mach2.83).",
};

export default function PhotographyPage() {
  return (
    <IDEShell>
      <div className="space-y-8 font-mono text-xs sm:text-sm">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Link href="/#photography" className="inline-flex items-center gap-1.5 text-xs text-[#4FA8E0] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>back to photography.md</span>
          </Link>

          <div className="flex items-center gap-2">
            <a
              href="https://mach283.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#4FA8E0] hover:underline bg-[#4FA8E0]/10 border border-[#4FA8E0]/30 px-3 py-1 rounded transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={INSTAGRAM_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#E1306C] hover:underline bg-[#E1306C]/10 border border-[#E1306C]/30 px-3 py-1 rounded transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow @{INSTAGRAM_PROFILE.username}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <h1 className="sr-only">Photography gallery</h1>
        <PhotographyGallery />
      </div>
    </IDEShell>
  );
}
