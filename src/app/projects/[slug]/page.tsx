import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { IDEShell } from "@/components/ide/IDEShell";
import { ArrowLeft, ExternalLink, ShieldCheck, Cpu, CheckCircle2, AlertTriangle } from "lucide-react";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <IDEShell>
      <div className="space-y-8 font-mono text-xs sm:text-sm">
        {/* Top Back Navigation */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs text-[#4FA8E0] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>back to projects.tsx</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <div className="space-y-3 border-b border-[#232323] pb-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-mono text-[#6A9955]">
              {`// case_study / ${project.filename}`}
            </span>
            {project.wipNotice && (
              <span className="inline-flex items-center gap-1 text-xs text-[#E24B4A] bg-[#1A0E0E] px-2.5 py-1 rounded border border-[#A32D2D]">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{project.wipNotice}</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#EDEEE9]">
            {project.name}
          </h1>

          <p className="text-sm sm:text-base text-[#7FA599] font-sans">
            {project.tagline}
          </p>

          {/* Quick Meta Row */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6A6A6A] pt-2">
            {project.role && (
              <div>
                <span className="text-[#CBD3CC]">Role:</span> {project.role}
              </div>
            )}
            {project.timeline && (
              <div>
                <span className="text-[#CBD3CC]">Timeline:</span> {project.timeline}
              </div>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4FA8E0] hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4FA8E0] hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>Visit the Repo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {project.previewType === "poster" && project.screenshotUrl ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-8">
              {/* Overview Section */}
              <div className="bg-[#0E0E0E] border border-[#232323] p-5 sm:p-6 rounded space-y-3 font-sans">
                <h3 className="text-sm font-mono font-semibold text-[#EDEEE9] uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4FA8E0]" />
                  <span>Executive Overview</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#CBD3CC] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Architecture Highlights */}
              {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-mono font-semibold text-[#EDEEE9] uppercase tracking-wider flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#F2B705]" />
                    <span>Architecture & System Design</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {project.architectureHighlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0E0E0E] border border-[#232323] p-4 rounded font-mono text-xs text-[#CBD3CC] space-y-1"
                      >
                        <div className="text-[#6A9955] text-[11px]">
                          {`// architecture_spec_0${idx + 1}.ts`}
                        </div>
                        <p className="leading-relaxed text-[#EDEEE9]">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Smaller uncropped poster on the right */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] rounded-lg overflow-hidden border border-[#28282C] bg-[#121214] shadow-xl">
                <Image
                  src={project.screenshotUrl}
                  alt={`${project.name} poster`}
                  width={800}
                  height={1192}
                  sizes="(min-width: 1024px) 340px, 90vw"
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Project Screenshot / Visual Banner */}
            {project.screenshotUrl && (
              <div className="rounded-lg overflow-hidden border border-[#28282C] bg-[#121214] shadow-xl">
                <Image
                  src={project.screenshotUrl}
                  alt={`${project.name} preview`}
                  width={1200}
                  height={675}
                  className="w-full h-auto object-cover max-h-[420px]"
                  priority
                />
              </div>
            )}

            {/* Overview Section */}
            <div className="bg-[#0E0E0E] border border-[#232323] p-5 sm:p-6 rounded space-y-3 font-sans">
              <h3 className="text-sm font-mono font-semibold text-[#EDEEE9] uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#4FA8E0]" />
                <span>Executive Overview</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD3CC] leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Architecture Highlights */}
            {project.architectureHighlights && project.architectureHighlights.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-mono font-semibold text-[#EDEEE9] uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#F2B705]" />
                  <span>Architecture & System Design</span>
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {project.architectureHighlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0E0E0E] border border-[#232323] p-4 rounded font-mono text-xs text-[#CBD3CC] space-y-1"
                    >
                      <div className="text-[#6A9955] text-[11px]">
                        {`// architecture_spec_0${idx + 1}.ts`}
                      </div>
                      <p className="leading-relaxed text-[#EDEEE9]">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Key Features */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-mono font-semibold text-[#EDEEE9] uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#6A9955]" />
            <span>Key Functional Deliverables</span>
          </h3>
          <div className="bg-[#0E0E0E] border border-[#232323] p-5 rounded space-y-2 font-mono text-xs">
            {project.keyFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[#CBD3CC]">
                <span className="text-[#F2B705] font-bold">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Tech Stack Listing */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-mono text-[#6A6A6A]">
            {"// tech_stack_manifest.json"}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono text-[#7FA599] bg-[#141414] px-3 py-1 rounded border border-[#232323]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </IDEShell>
  );
}
