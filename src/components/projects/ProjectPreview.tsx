import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectPreviewProps {
  project: Project;
  /** "sm" lets the browser frame shrink to its container (mobile expand). */
  size?: "sm" | "md";
}

/** Clean terminal-style card for projects that have no screenshot yet. */
const TerminalPlaceholder: React.FC<{ project: Project; size: "sm" | "md" }> = ({ project, size }) => (
  <div
    className={`${
      size === "sm" ? "w-full max-w-[280px]" : "w-[280px]"
    } h-[170px] overflow-hidden rounded-xl border border-[#28282C] bg-[#09090B] font-mono shadow-2xl select-none flex flex-col`}
  >
    <div className="flex shrink-0 items-center justify-between border-b border-[#28282C] bg-[#1A1A1D] px-3 py-1.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
      </div>
      <span className="max-w-[170px] truncate text-[10px] text-zinc-400">~/{project.id}</span>
      <span className="w-3" />
    </div>
    <div className="flex flex-1 flex-col gap-2 p-3 text-[11px] leading-snug">
      <p className="truncate text-[#EDEEE9]">
        <span className="text-[#6A9955]">$</span> {project.devCommand ?? "npm run dev"}
      </p>
      <p className="text-[#8A8A8A]">{`> ${project.name}`}</p>
      <div className="mt-auto flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded border border-[#232323] bg-[#141414] px-1.5 py-0.5 text-[10px] text-[#7FA599]"
          >
            {t}
          </span>
        ))}
      </div>
      <p className="text-[10px] text-[#8A8A8A]">
        <span className="text-[#F2B705]">▌</span> screenshot coming soon
      </p>
    </div>
  </div>
);

/** Browser / phone window mock-ups around the real screenshot. */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ project, size = "md" }) => {
  if (!project.screenshotUrl) return <TerminalPlaceholder project={project} size={size} />;

  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "")
    : (project.githubUrl?.replace(/^https?:\/\//, "") ?? project.domain);

  if (project.previewType === "mobile") {
    return (
      <div className="flex h-[190px] w-[110px] select-none flex-col overflow-hidden rounded-[22px] border-2 border-[#28282C] bg-[#121214] p-1 shadow-2xl">
        <div className="mx-auto my-1 h-1.5 w-7 shrink-0 rounded-full bg-[#28282C]" />
        <div className="relative flex-1 overflow-hidden rounded-[16px] border border-[#30363D]/60 bg-[#0D1117]">
          <Image
            src={project.screenshotUrl}
            alt={`${project.name} preview`}
            fill
            sizes="120px"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${
        size === "sm" ? "w-full max-w-[280px]" : "w-[280px]"
      } flex h-[170px] select-none flex-col overflow-hidden rounded-xl border border-[#28282C] bg-[#121214] shadow-2xl`}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-[#28282C] bg-[#1A1A1D] px-3 py-1.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <div className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#333338]" />
        </div>
        <span className="max-w-[150px] truncate text-[10px] text-zinc-400">{host}</span>
        <div className="w-3" />
      </div>
      <div className="relative flex-1 overflow-hidden bg-[#09090B]">
        <Image
          src={project.screenshotUrl}
          alt={`${project.name} preview`}
          fill
          sizes="280px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
};
