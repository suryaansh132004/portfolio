"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Terminal, ArrowDown, FileText } from "lucide-react";

const TYPE_SEQUENCE = [
  "full-stack developer",
  "frontend engineer",
  "CS undergrad @ Manipal Institute of Technology",
  "photographer — aviation & bird",
];
// Cursor colour per line (same palette as before).
const CURSOR_COLORS = ["bg-[#4FA8E0]", "bg-[#F2B705]", "bg-[#6A9955]", "bg-[#4FA8E0]"];
const LINE_OFFSETS = TYPE_SEQUENCE.map((_, i) =>
  TYPE_SEQUENCE.slice(0, i).reduce((sum, line) => sum + line.length, 0)
);
const TOTAL_CHARS = TYPE_SEQUENCE.reduce((sum, line) => sum + line.length, 0);
const TYPE_SPEED_MS = 30;

export const HeroSection: React.FC = () => {
  // Characters typed so far across all four lines, in order.
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTyped((n) => {
        if (n >= TOTAL_CHARS) {
          clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, TYPE_SPEED_MS);
    return () => clearInterval(timer);
  }, []);

  const typedLines = TYPE_SEQUENCE.map((line, i) =>
    line.slice(0, Math.max(0, typed - LINE_OFFSETS[i]))
  );

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="pt-4 pb-8 border-b border-[#232323]">
      {/* Hero Container with Profile Photo beside Name */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-4 flex-1">
          {/* $ whoami */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#7FA599]">
            <Terminal className="w-4 h-4 text-[#7FA599]" />
            <span>$ whoami</span>
          </div>

          {/* suryaansh_guleria + Blinking Yellow Cursor */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono text-[#EDEEE9] tracking-tight flex items-center flex-wrap gap-1">
              <span>suryaansh_guleria</span>
              <span className="inline-block text-[#F2B705] animate-blink font-light ml-1">
                ▌
              </span>
            </h1>
          </div>

          {/* Subtitles with > prefix in sky blue */}
          <div className="space-y-1.5 font-mono text-sm sm:text-base text-[#EDEEE9] max-w-3xl leading-relaxed">
            {TYPE_SEQUENCE.map((line, i) => {
              const text = typedLines[i];
              const previousDone = i === 0 || typedLines[i - 1].length >= TYPE_SEQUENCE[i - 1].length;
              return (
                <p key={line} className="flex items-center gap-2">
                  <span className="text-[#4FA8E0] font-bold">&gt;</span>
                  <span className="text-[#EDEEE9] font-medium">{text}</span>
                  {previousDone && text.length < line.length && (
                    <span className={`w-2 h-4 ${CURSOR_COLORS[i]} animate-pulse inline-block`} />
                  )}
                </p>
              );
            })}
          </div>

          {/* Action Buttons: ./view-projects & ./download-cv */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F2B705] text-[#000000] font-mono text-xs sm:text-sm font-bold rounded hover:bg-[#d9a404] transition-colors shadow-lg active:scale-98 cursor-pointer"
            >
              <span>./view-projects</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-[#4FA8E0] border border-[#4FA8E0]/40 font-mono text-xs sm:text-sm font-semibold rounded hover:bg-[#1A232A] hover:border-[#4FA8E0] transition-colors shadow-md cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>./download-cv</span>
            </a>
          </div>
        </div>

        {/* Profile Photo Avatar Frame beside Name */}
        <div className="relative group flex-shrink-0 self-center sm:self-auto">
          <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-56 lg:h-56 rounded-2xl border-2 border-[#232323] group-hover:border-[#F2B705] transition-all duration-300 overflow-hidden shadow-2xl bg-[#0E0E0E]">
            <Image
              src="/profile.jpeg"
              alt="Suryaansh Guleria"
              width={256}
              height={256}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          {/* Subtle IDE Status Badge */}
          <div className="absolute -bottom-1.5 -right-1.5 bg-[#141414] border border-[#232323] px-2.5 py-1 rounded text-[11px] font-mono text-[#6A9955] flex items-center gap-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#6A9955] animate-pulse" />
            <span>active</span>
          </div>
        </div>
      </div>
    </section>
  );
};
