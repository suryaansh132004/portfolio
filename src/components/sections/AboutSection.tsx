import Image from "next/image";
import { User, GraduationCap, School } from "lucide-react";
import { education } from "@/data/education";
import { CertChips } from "@/components/certificates/CertChips";

export const AboutSection = () => {
  return (
    <section id="about" className="space-y-4 pt-2 pb-8 border-b border-[#232323]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
          <span>{"// README.md"}</span>
        </div>
      </div>

      {/* Clean Rendered Markdown Styling */}
      <div className="bg-[#0E0E0E] border border-[#232323] p-5 sm:p-6 rounded space-y-4 font-sans text-xs sm:text-sm text-[#CBD3CC] leading-relaxed">

        {/* Top row: About header + candid polaroid photo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-3 flex-1">
            <h3 className="text-lg sm:text-xl font-mono font-semibold text-[#EDEEE9] flex items-center gap-2">
              <User className="w-5 h-5 text-[#4FA8E0]" />
              <span>About</span>
            </h3>

            <p className="text-[#CBD3CC] text-xs sm:text-sm leading-relaxed border-l-2 border-[#F2B705] pl-3 py-0.5 max-w-3xl">
              I&apos;m a Computer Science undergrad at Manipal Institute of Technology, Bengaluru,
              building full-stack web and mobile products. I&apos;ve interned as a frontend
              developer and I freelance on production web apps.
              Off the clock I&apos;m behind a camera, mostly shooting aviation, or on the
              basketball court.
            </p>
          </div>

          {/* Candid / secondary photo — polaroid-style frame */}
          <div className="group relative flex-shrink-0 self-center sm:self-start">
            <div className="bg-[#141414] border border-[#232323] group-hover:border-[#4FA8E0]/60 transition-all duration-300 p-1.5 pb-5 rounded shadow-xl rotate-2 group-hover:rotate-0 relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded overflow-hidden bg-[#0E0E0E]">
                <Image
                  src="/photo2.jpeg"
                  alt="Suryaansh Guleria — candid"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Polaroid caption */}
              <p className="absolute bottom-1 left-0 right-0 text-center text-[9px] font-mono text-[#6A6A6A] group-hover:text-[#7FA599] transition-colors">
                off-duty mode
              </p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="pt-2 space-y-2 font-mono text-xs">
          <span className="text-[#6A9955] text-[11px] block">{"// education"}</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {education.map((entry) => {
              const Icon = entry.kind === "university" ? GraduationCap : School;
              const iconColor = entry.kind === "university" ? "text-[#6A9955]" : "text-[#4FA8E0]";
              const program = entry.board ? `${entry.program} (${entry.board})` : entry.program;
              const detail = [entry.years, entry.cgpa ? `CGPA: ${entry.cgpa}` : null, entry.score]
                .filter(Boolean)
                .join(" · ");
              return (
                <div
                  key={entry.id}
                  className="flex items-start gap-2.5 p-2.5 bg-[#141414] border border-[#232323] rounded hover:border-[#3a3a3a] transition-colors"
                >
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[#EDEEE9] font-medium text-[11px]">{entry.institution}</p>
                    <p className="text-[#CBD3CC] text-[10px]">{program}</p>
                    {detail && <p className="text-[#8A8A8A] text-[10px]">{detail}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Industry Certifications (generated from data/certificates.ts) */}
        <div className="pt-2 space-y-2 font-mono text-xs border-t border-[#1a1a1a]">
          <span className="text-[#6A9955] text-[11px] block">{"// verified_certifications"}</span>
          <CertChips />
        </div>
      </div>
    </section>
  );
};
