"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ALSO_SHIPPED, FLAGSHIP_PROJECTS, projectHref, type Project } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { Reveal } from "@/components/ui/Reveal";

const PREVIEW_W = 280;
const PREVIEW_H = 190;
const ROWS: Project[] = [...FLAGSHIP_PROJECTS, ...ALSO_SHIPPED];

export const ProjectsSection: React.FC = () => {
  // null by default. Set on hover/focus, cleared on leave/blur. Drives bar, invert and dim.
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lastActive, setLastActive] = useState<Project>(ROWS[0]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [reduced, setReduced] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barWasVisible = useRef(false);

  useEffect(() => {
    const touchMq = window.matchMedia("(hover: none)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setIsTouch(touchMq.matches);
      setReduced(motionMq.matches);
    };
    sync();
    touchMq.addEventListener("change", sync);
    motionMq.addEventListener("change", sync);
    return () => {
      touchMq.removeEventListener("change", sync);
      motionMq.removeEventListener("change", sync);
    };
  }, []);

  // Slide the yellow bar to the active row (transform + height, 220ms ease-out).
  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    if (activeIndex === null || isTouch) {
      bar.style.opacity = "0";
      barWasVisible.current = false;
      return;
    }
    const row = rowRefs.current[activeIndex];
    if (!row) return;
    if (!barWasVisible.current) {
      // first placement after being hidden: appear in place, don't fly in from the top
      bar.style.transition = "opacity 200ms ease-out";
      bar.style.transform = `translateY(${row.offsetTop}px)`;
      bar.style.height = `${row.offsetHeight}px`;
      void bar.offsetHeight;
      bar.style.transition = "";
    } else {
      bar.style.transform = `translateY(${row.offsetTop}px)`;
      bar.style.height = `${row.offsetHeight}px`;
    }
    bar.style.opacity = "1";
    barWasVisible.current = true;
  }, [activeIndex, isTouch]);

  const place = useCallback((x: number, y: number) => {
    const box = containerRef.current;
    const el = previewRef.current;
    if (!box || !el) return;
    const nx = Math.min(Math.max(0, x), Math.max(0, box.clientWidth - PREVIEW_W));
    const ny = Math.min(Math.max(0, y), Math.max(0, box.clientHeight - PREVIEW_H));
    el.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
  }, []);

  /** Dock to the right of the row (keyboard focus / reduced motion). */
  const dock = useCallback(
    (index: number) => {
      const box = containerRef.current;
      const li = rowRefs.current[index];
      if (!box || !li) return;
      place(box.clientWidth - PREVIEW_W - 150, li.offsetTop + li.offsetHeight / 2 - PREVIEW_H / 2);
    },
    [place],
  );

  const activate = (index: number) => {
    setActiveIndex(index);
    setLastActive(ROWS[index]);
  };

  const follow = !isTouch && !reduced;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!follow || e.pointerType !== "mouse") return;
    const box = containerRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    place(e.clientX - rect.left + 28, e.clientY - rect.top - PREVIEW_H / 2);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const rows = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>("a[data-row]") ?? [],
    );
    const idx = rows.indexOf(document.activeElement as HTMLElement);
    if (idx === -1) return;
    e.preventDefault();
    rows[idx + (e.key === "ArrowDown" ? 1 : -1)]?.focus(); // focus -> activeIndex
  };

  const renderRow = (project: Project, index: number, small: boolean) => {
    const isActive = activeIndex === index;
    const dimmed = activeIndex !== null && !isActive;
    const isOpen = isTouch && expanded === project.id;
    const external = project.tier === "also";
    const href = projectHref(project);

    const className = `focus-ring group relative block -mx-4 px-4 ${
      small ? "py-3.5 md:py-4" : "py-5 md:py-6"
    } border-b border-[#232323] transition-[background-color,color,opacity] duration-200 ease-out motion-reduce:transition-none ${
      isActive ? "bg-[#F3EFE4] text-[#0A0A0A]" : "text-[#EDEEE9]"
    } ${dimmed ? "opacity-35" : "opacity-100"}`;

    const handlers = {
      "data-row": "",
      onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse") return;
        activate(index);
        if (!follow) dock(index);
      },
      onFocus: () => {
        activate(index);
        dock(index);
      },
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        if (isTouch && expanded !== project.id) {
          e.preventDefault();
          setExpanded(project.id);
        }
      },
      className,
    };

    const body = (
      <>
        <div className="grid grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-center gap-x-4 md:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.95fr)_4.5rem]">
          <span className={`text-[11px] ${isActive ? "text-[#4A4A4A]" : "text-[#8A8A8A]"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <h3
              className={`font-sans font-semibold leading-none tracking-[-0.04em] break-words ${
                small ? "text-2xl sm:text-3xl lg:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl"
              }`}
            >
              {project.domain}
            </h3>
            <p
              className={`mt-2 text-[11px] font-bold md:hidden ${
                isActive ? "text-[#1B5FA0]" : "text-[#F2B705]"
              }`}
            >
              {project.metric}
            </p>
          </div>

          <p
            className={`hidden font-sans text-sm leading-snug md:block ${
              isActive ? "text-[#2A2A2A]" : "text-[#B3BBB4]"
            }`}
          >
            {project.shortTagline}
          </p>

          <div className="hidden min-w-0 md:block">
            <p
              className={`text-[11px] font-bold tracking-wide transition-colors duration-200 motion-reduce:transition-none ${
                isActive ? "text-[#1B5FA0]" : "text-[#EDEEE9]"
              }`}
            >
              {project.metric}
            </p>
            <p className={`mt-1 text-[10px] tracking-wide ${isActive ? "text-[#3A3A3A]" : "text-[#8A8A8A]"}`}>
              {project.metricLabel}
            </p>
          </div>

          <span
            aria-hidden="true"
            className={`hidden text-right text-[11px] font-bold tracking-wider text-[#1B5FA0] transition-opacity duration-200 motion-reduce:transition-none md:block ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            {external ? "REPO ↗" : "DIVE ↓"}
          </span>

          <span className="text-right text-sm text-[#8A8A8A] md:hidden" aria-hidden="true">
            {isOpen ? "−" : "+"}
          </span>
        </div>

        {isOpen && (
          <div className="mt-4 space-y-3 pl-10 md:hidden">
            <p className="font-sans text-sm leading-snug text-[#B3BBB4]">{project.shortTagline}</p>
            <p className="text-[10px] tracking-wide text-[#8A8A8A]">{project.metricLabel}</p>
            <ProjectPreview project={project} size="sm" />
            <p className="text-xs font-bold text-[#4FA8E0]">open →</p>
          </div>
        )}
      </>
    );

    return (
      <li
        key={project.id}
        ref={(el) => {
          rowRefs.current[index] = el;
        }}
      >
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" {...handlers}>
            {body}
          </a>
        ) : (
          <Link href={href} {...handlers}>
            {body}
          </Link>
        )}
      </li>
    );
  };

  return (
    <Reveal>
      <section id="projects" className="space-y-6 pb-8 pt-2 border-b border-[#232323]">
        <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#6A9955] sm:text-base">
          <span>{"// projects.tsx"}</span>
        </div>

        <div
          ref={containerRef}
          className="relative font-mono"
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActiveIndex(null)}
          onBlur={(e) => {
            if (!containerRef.current?.contains(e.relatedTarget as Node | null)) setActiveIndex(null);
          }}
          onKeyDown={onKeyDown}
        >
          <ul className="border-t border-[#232323]">
            {FLAGSHIP_PROJECTS.map((p, i) => renderRow(p, i, false))}
          </ul>

          <div
            className="flex items-center gap-2 pb-3 pt-10 text-sm font-semibold text-[#6A9955] sm:text-base"
            onPointerEnter={() => setActiveIndex(null)}
          >
            <span>{"// also_shipped.json"}</span>
          </div>
          <ul className="border-t border-[#232323]">
            {ALSO_SHIPPED.map((p, i) => renderRow(p, FLAGSHIP_PROJECTS.length + i, true))}
          </ul>

          {/* Sliding yellow bar: hidden until a row is active */}
          <span
            ref={barRef}
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 top-0 z-20 hidden w-1 bg-[#F2B705] opacity-0 shadow-[0_0_14px_rgba(242,183,5,0.7)] transition-[transform,height,opacity] duration-[220ms] ease-out motion-reduce:transition-none md:block"
          />

          {/* Floating / docked preview (desktop only; never intercepts the pointer) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-30 hidden transition-opacity duration-200 motion-reduce:transition-none md:block ${
              activeIndex !== null ? "opacity-100" : "opacity-0"
            }`}
            style={{ width: PREVIEW_W, height: PREVIEW_H, willChange: "transform" }}
          >
            {activeIndex !== null && <ProjectPreview project={lastActive} />}
          </div>
        </div>
      </section>
    </Reveal>
  );
};
