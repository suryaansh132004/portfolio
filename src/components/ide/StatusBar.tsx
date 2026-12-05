"use client";

import React, { useEffect, useState } from "react";
import { AVAILABILITY } from "@/config/site";

interface StatusBarProps {
  sudo: boolean;
  onOpenPalette: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ sudo, onOpenPalette }) => {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 flex h-7 select-none items-center justify-between gap-3 border-t border-[#232323] bg-[#0A0A0A] px-3 font-mono text-[11px] text-[#9A9A9A] sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <span className="hidden text-[#4FA8E0] sm:inline">{sudo ? "root" : "guest"}@suryaansh</span>
        <span className="flex min-w-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              AVAILABILITY.available ? "bg-[#4ADE80] animate-pulse motion-reduce:animate-none" : "bg-[#6A6A6A]"
            }`}
          />
          <span className="truncate text-[#CBD3CC]">{AVAILABILITY.text}</span>
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="tabular-nums">BLR {time} IST</span>
        <button
          type="button"
          onClick={onOpenPalette}
          className="focus-ring rounded border border-[#232323] px-1.5 text-[10px] text-[#CBD3CC] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] motion-reduce:transition-none"
          aria-label="Open command palette"
        >
          <span aria-hidden="true">Ctrl+K</span>
          <span className="sr-only">Command palette</span>
        </button>
      </div>
    </footer>
  );
};
