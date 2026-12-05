import Image from "next/image";
import { MapPin } from "lucide-react";
import type { PhotoItem } from "@/data/photography";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function InstagramEmbedCard({ photo }: { photo: PhotoItem }) {
  return (
    <a
      href={photo.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-[#0E0E0E] border border-[#232323] hover:border-[#E1306C] transition-all rounded overflow-hidden flex flex-col font-mono text-xs hover:scale-[1.01]"
    >
      <div className="aspect-video bg-[#121212] border-b border-[#232323] p-3 relative overflow-hidden">
        {photo.imageUrl && (
          <Image
            src={photo.imageUrl}
            alt={photo.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        )}

        <div className="relative z-20 flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#F2B705] bg-[#000000]/85 px-2 py-0.5 rounded border border-[#232323] font-medium tracking-wide">
            {photo.category}
          </span>
          <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C] group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="p-4 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between gap-3 text-[11px] border-b border-[#181818] pb-2">
          <span className="text-[#EDEEE9] font-semibold truncate">{photo.title}</span>
          <span className="flex items-center gap-1 text-[#6A6A6A] group-hover:text-[#CBD3CC] transition-colors shrink-0">
            <MapPin className="w-3 h-3 text-[#4FA8E0]" />
            <span>{photo.location}</span>
          </span>
        </div>

        {photo.description && (
          <p className="text-xs font-sans text-[#CBD3CC] leading-relaxed line-clamp-3">{photo.description}</p>
        )}
      </div>
    </a>
  );
}
