"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { IDETabBar } from "./IDETabBar";
import { StatusBar } from "./StatusBar";
import { Terminal } from "lucide-react";

// Lazy: the palette code is fetched the first time it is opened.
const CommandPalette = dynamic(() => import("./CommandPalette"));

interface IDEShellProps {
  children: React.ReactNode;
}

export const IDEShell: React.FC<IDEShellProps> = ({ children }) => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sudo, setSudo] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Cmd/Ctrl + K toggles the palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.sudo = sudo ? "on" : "off";
  }, [sudo]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(id);
  }, [toast]);

  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const toggleSudo = useCallback(() => {
    setSudo((cur) => {
      setToast(
        cur
          ? "sudo -k: back to guest. nothing was harmed."
          : "[sudo] password for guest: ******** accepted. you are root. nothing changed, but it feels good.",
      );
      return !cur;
    });
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#000000] text-[#CBD3CC] font-mono flex flex-col justify-start">
      {/* Full Viewport IDE Window Chrome (Edge-to-Edge) */}
      <div className="w-full min-h-screen bg-[#000000] flex flex-col relative">
        {/* Top Window Header Chrome (Spans 100% width of browser top edge) */}
        <header className="w-full bg-[#141414] border-b border-[#232323] px-4 sm:px-6 py-2.5 flex items-center justify-between select-none sticky top-0 z-50">
          {/* 3 Neutral Traffic-Light Dots */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#3a3a3a] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#3a3a3a] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#3a3a3a] inline-block" />
            <span className="ml-3 text-xs font-mono text-[#6A6A6A] hidden sm:inline-block">
              suryaansh.dev
            </span>
          </div>

          {/* Center Mobile Title */}
          <div className="text-xs font-mono text-[#6A6A6A] sm:hidden flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#4FA8E0]" />
            <span>suryaansh.dev</span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              className="focus-ring text-[11px] font-mono px-2.5 py-1 rounded border border-[#232323] bg-[#141414] text-[#9A9A9A] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors flex items-center gap-1.5"
              aria-label="Open command palette"
            >
              <span aria-hidden="true">Ctrl+K</span>
            </button>
          </div>
        </header>

        {/* Persistent Edge-to-Edge Tab Bar */}
        <div className="w-full sticky top-[41px] z-40">
          <IDETabBar />
        </div>

        {/* Main Editor Content Area (extra bottom padding clears the status bar) */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-8 md:py-10 pb-16 space-y-12">
          {children}
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-10 left-1/2 z-[120] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded border border-[#F2B705]/60 bg-[#0E0E0E] px-4 py-2.5 font-mono text-xs text-[#EDEEE9] shadow-2xl"
        >
          <span className="text-[#6A9955]">$</span> {toast}
        </div>
      )}

      <StatusBar sudo={sudo} onOpenPalette={() => setPaletteOpen(true)} />

      {paletteOpen && (
        <CommandPalette onClose={closePalette} sudo={sudo} onToggleSudo={toggleSudo} />
      )}
    </div>
  );
};
