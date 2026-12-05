"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  matrixProjects,
  skills,
  type MatrixProject,
  type ProjectId,
  type Skill,
} from "@/data/skills";
import { findCertificate, goToCert } from "@/data/certificates";
import { PROJECTS } from "@/data/projects";

const PROJECT_COUNT = matrixProjects.length;
// Skill column ~220-240px, project columns share the rest equally (min 72px).
// Derived from the data: columns that are real portfolio projects vs. jobs/internships.
const projectCount = matrixProjects.filter((p) => PROJECTS.some((x) => x.id === p.id)).length;
const jobCount = PROJECT_COUNT - projectCount;
const GRID_COLS = `var(--name-w) repeat(${PROJECT_COUNT}, minmax(4.5rem, 1fr))`;
const MIN_WIDTH = `calc(var(--name-w) + ${PROJECT_COUNT} * 4.5rem + 4rem)`;

const ROW_HL = "bg-[#1A1606]";
const COL_HL = "bg-[#0C1722]";
const COL_PIN = "bg-[#10202F]";

interface HoverState {
  skill: string | null;
  col: ProjectId | null;
}
const NO_HOVER: HoverState = { skill: null, col: null };

const glyphFor = (project: MatrixProject): string => (project.kind === "job" ? "◆" : "●");
const glyphColor = (project: MatrixProject): string =>
  project.kind === "job" ? "text-[#4FA8E0]" : "text-[#F2B705]";

const chipClass =
  "focus-ring inline-flex items-center rounded border border-[#2A2A2A] bg-[#141414] px-2 py-0.5 text-[11px] uppercase tracking-wide text-[#EDEEE9] transition-colors hover:border-[#4FA8E0] motion-reduce:transition-none";

export const EvidenceMatrix: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [pinnedCol, setPinnedCol] = useState<ProjectId | null>(null);
  const [headerHover, setHeaderHover] = useState<ProjectId | null>(null);
  const [hover, setHover] = useState<HoverState>(NO_HOVER);
  const [focusPos, setFocusPos] = useState<{ r: number; c: number }>({ r: 1, c: 0 });
  const [canScrollRight, setCanScrollRight] = useState(false);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const scrollerRef = useRef<HTMLDivElement>(null);

  const grouped = useMemo(
    () =>
      CATEGORY_ORDER.map((category) => ({
        category,
        items: skills.filter((s) => s.category === category),
      })),
    [],
  );

  const rowIndex = useMemo(() => {
    const map = new Map<string, number>();
    let i = 1;
    grouped.forEach((g) => g.items.forEach((s) => map.set(s.name, i++)));
    return map;
  }, [grouped]);
  const totalRows = rowIndex.size;

  // Edge fade: only while there is more content to the right.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const colFocus: ProjectId | null = headerHover ?? pinnedCol;
  const selectedSkill: Skill | undefined = skills.find((s) => s.name === selected);
  const selectedCert = selectedSkill?.certId ? findCertificate(selectedSkill.certId) : undefined;
  const pinnedProject = matrixProjects.find((p) => p.id === pinnedCol);

  const clearHover = () => {
    setHover(NO_HOVER);
    setHeaderHover(null);
  };

  const setRef = (key: string) => (el: HTMLButtonElement | null) => {
    if (el) cellRefs.current.set(key, el);
    else cellRefs.current.delete(key);
  };

  const moveFocus = useCallback(
    (r: number, c: number) => {
      const nr = Math.max(0, Math.min(totalRows, r));
      const nc = Math.max(nr === 0 ? 1 : 0, Math.min(PROJECT_COUNT, c));
      setFocusPos({ r: nr, c: nc });
      cellRefs.current.get(`${nr}-${nc}`)?.focus();
    },
    [totalRows],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-r]");
    if (!target) return;
    const r = Number(target.dataset.r);
    const c = Number(target.dataset.c);
    const moves: Record<string, [number, number]> = {
      ArrowDown: [r + 1, c],
      ArrowUp: [r - 1, c],
      ArrowRight: [r, c + 1],
      ArrowLeft: [r, c - 1],
      Home: [r, 0],
      End: [r, PROJECT_COUNT],
    };
    const next = moves[e.key];
    if (next) {
      e.preventDefault();
      moveFocus(next[0], next[1]);
    }
  };

  // Skill selection and column pinning are mutually exclusive (one terminal line).
  const selectSkill = (name: string) => {
    setPinnedCol(null);
    setSelected((cur) => (cur === name ? null : name));
  };
  const pinColumn = (id: ProjectId) => {
    setSelected(null);
    setPinnedCol((cur) => (cur === id ? null : id));
  };

  /** Keyboard focus highlights like hover; mouse focus (click) does not, so nothing sticks. */
  const hoverFromFocus = (e: React.FocusEvent<HTMLElement>, next: HoverState) => {
    if (e.currentTarget.matches(":focus-visible")) setHover(next);
  };

  const cellFocusProps = (r: number, c: number) => ({
    "data-r": r,
    "data-c": c,
    tabIndex: focusPos.r === r && focusPos.c === c ? 0 : -1,
  });

  const matches = selectedSkill
    ? matrixProjects.filter((p) => selectedSkill.usedIn.includes(p.id))
    : [];
  const pinnedSkills = pinnedCol ? skills.filter((s) => s.usedIn.includes(pinnedCol)) : [];

  const renderChip = (p: MatrixProject) => {
    const inner = (
      <>
        <span className={`${glyphColor(p)} mr-1`} aria-hidden="true">
          {glyphFor(p)}
        </span>
        {p.label}
      </>
    );
    if (!p.href) return <span key={p.id} className={chipClass}>{inner}</span>;
    return p.href.startsWith("/") ? (
      <Link key={p.id} href={p.href} className={chipClass}>
        {inner}
      </Link>
    ) : (
      <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={chipClass}>
        {inner}
      </a>
    );
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Summary + legend */}
      <div className="space-y-2 text-xs">
        <p className="break-words">
          <span className="text-[#6A9955]">$</span>{" "}
          <span className="text-[#EDEEE9]">./skills --with-evidence</span>{" "}
          <span className="text-[#8A8A8A]">
            {`# ${skills.length} skills · ${projectCount} ${projectCount === 1 ? "project" : "projects"} · ${jobCount} ${jobCount === 1 ? "job" : "jobs"} · every dot is a repo or a job`}
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#9A9A9A]">
          <span>
            <span className="text-[#F2B705]" aria-hidden="true">●</span> project
          </span>
          <span>
            <span className="text-[#4FA8E0]" aria-hidden="true">◆</span> job
          </span>
          <span>
            <span className="text-[#6A9955]">cert</span> certification, no project yet
          </span>
          <span>– no evidence yet</span>
        </div>
      </div>

      {/* Terminal line (fixed min-height, so nothing shifts) */}
      <div className="min-h-[5rem] sm:min-h-[3.5rem] space-y-2 text-xs" aria-live="polite">
        {pinnedProject ? (
          <>
            <p className="break-words">
              <span className="text-[#6A9955]">$</span>{" "}
              <span className="text-[#EDEEE9]">cat projects/{pinnedProject.id}.stack</span>{" "}
              <span className="text-[#8A8A8A]">
                {`# ${pinnedSkills.length} ${pinnedSkills.length === 1 ? "skill" : "skills"}`}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {pinnedSkills.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => selectSkill(s.name)}
                  className={chipClass}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="break-words">
              <span className="text-[#6A9955]">$</span>{" "}
              <span className="text-[#EDEEE9]">
                grep -rl &quot;{selectedSkill ? selectedSkill.name : "skill"}&quot; work/
              </span>{" "}
              <span className="text-[#8A8A8A]">
                {selectedSkill
                  ? `# ${matches.length} ${matches.length === 1 ? "match" : "matches"}`
                  : "# click a skill, or pin a project header"}
              </span>
            </p>
            {selectedSkill && (
              <div className="flex flex-wrap items-center gap-2">
                {matches.map(renderChip)}
                {matches.length === 0 && (
                  <span className="text-[11px] text-[#8A8A8A]">
                    no project evidence yet
                    {selectedCert ? ` · certified: ${selectedCert.title}` : ""}
                  </span>
                )}
                {matches.length > 0 && selectedCert && (
                  <span className="text-[11px] text-[#6A9955]">
                    + certified: {selectedCert.title}
                  </span>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Matrix: full content width, scrolls inside its own container below ~900px */}
      <div className="relative border-t border-[#232323]">
        <div ref={scrollerRef} className="overflow-x-auto overscroll-x-contain">
          <div
            role="grid"
            aria-label="Skills evidence matrix: skills versus the projects and jobs that used them"
            aria-rowcount={totalRows + 1}
            aria-colcount={PROJECT_COUNT + 1}
            className="pr-16 [--name-w:9.5rem] sm:[--name-w:14rem] lg:[--name-w:15rem]"
            style={{ minWidth: MIN_WIDTH }}
            onKeyDown={onKeyDown}
            onMouseLeave={clearHover}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) clearHover();
            }}
          >
            {/* Header row */}
            <div role="row" className="grid" style={{ gridTemplateColumns: GRID_COLS }}>
              <div
                role="columnheader"
                className="sticky left-0 z-20 flex items-end bg-black pb-1.5 text-[10px] uppercase tracking-wider text-[#8A8A8A]"
              >
                skill <span className="ml-auto pr-2">#</span>
              </div>
              {matrixProjects.map((p, i) => {
                const isCol = colFocus === p.id;
                const pinned = pinnedCol === p.id;
                return (
                  <div
                    key={p.id}
                    role="columnheader"
                    className={`relative h-32 border-l border-[#1C1C1C] transition-colors motion-reduce:transition-none ${
                      isCol ? (pinned ? COL_PIN : COL_HL) : ""
                    }`}
                  >
                    <button
                      ref={setRef(`0-${i + 1}`)}
                      type="button"
                      {...cellFocusProps(0, i + 1)}
                      aria-pressed={pinned}
                      aria-label={`${p.label} (${p.kind}): pin to show its skills`}
                      onMouseEnter={() => setHeaderHover(p.id)}
                      onMouseLeave={() => setHeaderHover(null)}
                      onFocus={(e) => {
                        setFocusPos({ r: 0, c: i + 1 });
                        if (e.currentTarget.matches(":focus-visible")) setHeaderHover(p.id);
                      }}
                      onBlur={() => setHeaderHover(null)}
                      onClick={() => pinColumn(p.id)}
                      className="focus-ring absolute inset-0 w-full"
                    >
                      {/* label starts at the column centre and rises at -50deg */}
                      <span
                        className={`absolute bottom-1 left-1/2 origin-bottom-left -rotate-[50deg] whitespace-nowrap text-[11px] font-semibold transition-colors motion-reduce:transition-none ${
                          isCol ? "text-[#F2B705]" : "text-[#CBD3CC]"
                        }`}
                      >
                        <span className={glyphColor(p)} aria-hidden="true">
                          {glyphFor(p)}
                        </span>{" "}
                        {p.label}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {grouped.map(({ category, items }) => (
              <React.Fragment key={category}>
                <div role="row" className="grid">
                  <div
                    role="rowheader"
                    aria-colspan={PROJECT_COUNT + 1}
                    className="sticky left-0 border-b border-[#3A3A3A] pb-1.5 pt-5 text-[10px] tracking-[0.18em] text-[#8A8A8A]"
                  >
                    {CATEGORY_LABELS[category]}
                  </div>
                </div>

                {items.map((skill) => {
                  const r = rowIndex.get(skill.name) ?? 1;
                  const isHovered = hover.skill === skill.name;
                  const isSelected = selected === skill.name;
                  const rowOn = isHovered || isSelected;
                  const count = skill.usedIn.length;
                  const zero = count === 0;
                  const dimmedByCol = colFocus !== null && !skill.usedIn.includes(colFocus);
                  const rowBg = rowOn ? ROW_HL : "bg-black";
                  const cert = skill.certId ? findCertificate(skill.certId) : undefined;

                  return (
                    <div
                      key={skill.name}
                      role="row"
                      className={`grid border-b border-[#161616] transition-opacity duration-200 motion-reduce:transition-none ${
                        rowOn ? ROW_HL : ""
                      } ${dimmedByCol ? "opacity-30" : "opacity-100"}`}
                      style={{ gridTemplateColumns: GRID_COLS }}
                    >
                      <div
                        role="rowheader"
                        className={`sticky left-0 z-10 flex items-center gap-2 pr-2 ${rowBg}`}
                      >
                        <button
                          ref={setRef(`${r}-0`)}
                          type="button"
                          {...cellFocusProps(r, 0)}
                          aria-pressed={isSelected}
                          aria-label={`${skill.name}: ${count} ${count === 1 ? "project" : "projects"}${
                            cert ? `, certified: ${cert.title}` : ""
                          }. Show matches`}
                          onMouseEnter={() => setHover({ skill: skill.name, col: null })}
                          onFocus={(e) => {
                            setFocusPos({ r, c: 0 });
                            hoverFromFocus(e, { skill: skill.name, col: null });
                          }}
                          onClick={() => selectSkill(skill.name)}
                          className={`focus-ring flex h-9 min-w-0 flex-1 items-center text-left text-xs transition-colors motion-reduce:transition-none ${
                            isSelected
                              ? "font-semibold text-[#F2B705]"
                              : zero
                                ? "text-[#808080]"
                                : "text-[#EDEEE9]"
                          }`}
                        >
                          <span className="truncate" title={skill.name}>
                            {skill.name}
                          </span>
                        </button>
                        {cert && (
                          <button
                            type="button"
                            onClick={() => goToCert(cert.id)}
                            title={`Certified: ${cert.officialTitle}. Jump to certificate`}
                            aria-label={`Jump to certificate: ${cert.officialTitle}`}
                            className="focus-ring shrink-0 rounded border border-[#2F4A2A] px-1 text-[9px] leading-4 text-[#6A9955] transition-colors hover:border-[#6A9955] hover:text-[#8DBF6F] motion-reduce:transition-none"
                          >
                            cert
                          </button>
                        )}
                        <span
                          className={`shrink-0 text-[10px] ${zero ? "text-[#808080]" : "text-[#9A9A9A]"}`}
                          aria-hidden="true"
                        >
                          {zero ? "–" : count}
                        </span>
                      </div>

                      {matrixProjects.map((p, i) => {
                        const c = i + 1;
                        const used = skill.usedIn.includes(p.id);
                        const colOn = colFocus === p.id;
                        const crossOn = hover.col === p.id;
                        const cellBg = rowOn
                          ? ""
                          : colOn
                            ? pinnedCol === p.id && headerHover === null
                              ? COL_PIN
                              : COL_HL
                            : crossOn
                              ? COL_HL
                              : "";
                        return (
                          <button
                            key={p.id}
                            ref={setRef(`${r}-${c}`)}
                            type="button"
                            {...cellFocusProps(r, c)}
                            aria-label={`${skill.name}: ${used ? "used in" : "not used in"} ${p.label}`}
                            onMouseEnter={() => setHover({ skill: skill.name, col: p.id })}
                            onFocus={(e) => {
                              setFocusPos({ r, c });
                              hoverFromFocus(e, { skill: skill.name, col: p.id });
                            }}
                            onClick={() => selectSkill(skill.name)}
                            className={`focus-ring flex h-9 items-center justify-center border-l border-[#1C1C1C] text-sm transition-colors motion-reduce:transition-none ${cellBg}`}
                          >
                            {used && (
                              <span className={glyphColor(p)} aria-hidden="true">
                                {glyphFor(p)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* scroll-edge fade */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black to-transparent transition-opacity duration-200 motion-reduce:transition-none ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <p className="text-[11px] text-[#8A8A8A]">
        {"// hover for the crosshair · click a skill to grep · click a header to pin · arrow keys move"}
      </p>
    </div>
  );
};
