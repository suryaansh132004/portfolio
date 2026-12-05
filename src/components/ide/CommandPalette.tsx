"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { CornerDownLeft } from "lucide-react";
import { PROJECTS, projectHref } from "@/data/projects";
import { CONTACT } from "@/config/site";

interface Command {
  id: string;
  group: "jump" | "projects" | "links" | "misc";
  label: string;
  hint: string;
  keywords?: string;
  run: () => void;
}

interface CommandPaletteProps {
  onClose: () => void;
  sudo: boolean;
  onToggleSudo: () => void;
}

const SECTIONS: Array<{ id: string; label: string; keywords: string }> = [
  { id: "hero", label: "index", keywords: "home top hero whoami" },
  { id: "receipts", label: "receipts", keywords: "stats numbers" },
  { id: "about", label: "readme", keywords: "about bio" },
  { id: "stack", label: "skills", keywords: "stack matrix evidence" },
  { id: "projects", label: "projects", keywords: "work shipped" },
  { id: "certificates", label: "certs", keywords: "certificates credentials" },
  { id: "photography", label: "photography", keywords: "photos instagram camera" },
  { id: "misc", label: "games.json", keywords: "gaming games steam" },
  { id: "contact", label: "contact", keywords: "email hire" },
];

const GROUP_LABEL: Record<Command["group"], string> = {
  jump: "jump to",
  projects: "open project",
  links: "links",
  misc: "misc",
};

const CommandPalette: React.FC<CommandPaletteProps> = ({ onClose, sudo, onToggleSudo }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(() => {
    const goto = (id: string) => {
      if (window.location.pathname === "/") {
        if (id === "hero") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${id}`);
      }
    };
    const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

    return [
      ...SECTIONS.map<Command>((s) => ({
        id: `go-${s.id}`,
        group: "jump",
        label: s.label,
        hint: `#${s.id}`,
        keywords: s.keywords,
        run: () => goto(s.id),
      })),
      ...PROJECTS.map<Command>((p) => {
        const href = projectHref(p);
        const internal = href.startsWith("/");
        return {
          id: `project-${p.id}`,
          group: "projects",
          label: p.domain,
          hint: internal ? "case study" : "github",
          keywords: `${p.title} ${p.techStack.join(" ")}`,
          run: () => (internal ? router.push(href) : open(href)),
        };
      }),
      {
        id: "cv",
        group: "links",
        label: "./download-cv",
        hint: "pdf",
        keywords: "resume cv download",
        run: () => open(CONTACT.cv),
      },
      { id: "gh", group: "links", label: "github", hint: "suryaansh132004", run: () => open(CONTACT.github) },
      { id: "li", group: "links", label: "linkedin", hint: "in/suryaanshguleria", run: () => open(CONTACT.linkedin) },
      {
        id: "mail",
        group: "links",
        label: "sudo hire suryaansh",
        hint: "email",
        keywords: "contact hire mail",
        run: () => {
          window.location.href = `mailto:${CONTACT.email}`;
        },
      },
      {
        id: "sudo",
        group: "misc",
        label: sudo ? "sudo -k  (drop root)" : "sudo",
        hint: "easter egg",
        keywords: "root admin",
        run: onToggleSudo,
      },
    ];
  }, [router, sudo, onToggleSudo]);

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return commands;
    return commands.filter((c) => {
      const hay = `${c.label} ${c.hint} ${c.keywords ?? ""} ${GROUP_LABEL[c.group]}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus();
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${index}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (cmd: Command | undefined) => {
    if (!cmd) return;
    onClose();
    // let the dialog unmount (and restore focus) before navigating
    window.setTimeout(cmd.run, 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[index]);
    }
  };

  let lastGroup: Command["group"] | null = null;

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#0E0E0E] font-mono shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-[#232323] px-4 py-3">
          <span className="text-[#6A9955]" aria-hidden="true">$</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[index] ? `palette-opt-${filtered[index].id}` : undefined}
            placeholder="type a command…  (projects, skills, cv, sudo)"
            className="w-full bg-transparent text-sm text-[#EDEEE9] placeholder:text-[#767676] outline-none"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="rounded border border-[#2A2A2A] px-1.5 py-0.5 text-[10px] text-[#9A9A9A]">esc</kbd>
        </div>

        <ul
          id="palette-list"
          ref={listRef}
          role="listbox"
          aria-label="Commands"
          className="max-h-[50vh] overflow-y-auto py-1"
        >
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-xs text-[#8A8A8A]">
              command not found: {query}
            </li>
          )}
          {filtered.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <React.Fragment key={cmd.id}>
                {showGroup && (
                  <li role="presentation" className="px-4 pb-1 pt-3 text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                    {GROUP_LABEL[cmd.group].toUpperCase()}
                  </li>
                )}
                <li
                  id={`palette-opt-${cmd.id}`}
                  role="option"
                  aria-selected={i === index}
                  data-idx={i}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(cmd)}
                  className={`mx-1 flex cursor-pointer items-center justify-between gap-3 rounded px-3 py-2 text-xs ${
                    i === index ? "bg-[#1A1606] text-[#F2B705]" : "text-[#CBD3CC]"
                  }`}
                >
                  <span className="truncate">{cmd.label}</span>
                  <span className="flex shrink-0 items-center gap-2 text-[10px] text-[#9A9A9A]">
                    {cmd.hint}
                    {i === index && <CornerDownLeft className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </li>
              </React.Fragment>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-[#232323] px-4 py-2 text-[10px] text-[#8A8A8A]">
          <span>↑↓ navigate · ↵ run · esc close</span>
          <span>{sudo ? "root@suryaansh" : "guest@suryaansh"}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CommandPalette;
