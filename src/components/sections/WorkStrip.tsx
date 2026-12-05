import { Briefcase, Code2 } from "lucide-react";

export const WorkStrip = () => {
  return (
    <section id="work" className="space-y-4 pt-2 pb-6 border-b border-[#232323]">
      <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
        <span>{"// styles.css"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Freelance - Vishambrio */}
        <div className="bg-[#0E0E0E] border border-[#232323] hover:border-[#3a3a3a] transition-colors p-4 rounded flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <span className="inline-block text-[11px] font-mono font-bold text-[#F2B705] bg-[#1A1608] px-2 py-0.5 rounded border border-[#3A2D00]">
              Freelance
            </span>
            <h3 className="text-base font-mono font-semibold text-[#EDEEE9] flex items-center gap-2 pt-1">
              <Code2 className="w-4 h-4 text-[#4FA8E0]" />
              <span>Vishambrio Cabs</span>
            </h3>
            <p className="text-xs font-mono text-[#CBD3CC]">
              full-stack web dev
            </p>
          </div>
          <div className="text-[11px] font-mono text-[#6A6A6A] pt-2 border-t border-[#191919]">
            Next.js / Tailwind.CSS / Supabase / Razorpay
          </div>
        </div>

        {/* Card 2: Internship - Incture */}
        <div className="bg-[#0E0E0E] border border-[#232323] hover:border-[#3a3a3a] transition-colors p-4 rounded flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <span className="inline-block text-[11px] font-mono font-bold text-[#F2B705] bg-[#1A1608] px-2 py-0.5 rounded border border-[#3A2D00]">
              Internship
            </span>
            <h3 className="text-base font-mono font-semibold text-[#EDEEE9] flex items-center gap-2 pt-1">
              <Briefcase className="w-4 h-4 text-[#4FA8E0]" />
              <span>Incture</span>
            </h3>
            <p className="text-xs font-mono text-[#CBD3CC]">
              SAP UI5 frontend developer
            </p>
          </div>
          <div className="text-[11px] font-mono text-[#6A6A6A] pt-2 border-t border-[#191919]">
            Enterprise Solutions · SAP UI5 / OData / JavaScript
          </div>
        </div>
      </div>
    </section>
  );
};
