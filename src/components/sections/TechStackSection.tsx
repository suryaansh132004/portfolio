import { EvidenceMatrix } from "@/components/sections/EvidenceMatrix";
import { Reveal } from "@/components/ui/Reveal";

export const TechStackSection = () => {
  return (
    <Reveal>
      <section id="stack" className="space-y-6 pt-2 pb-12 border-b border-[#232323]">
        <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
          <span>{"// stack.tree.ts"}</span>
        </div>
        <EvidenceMatrix />
      </section>
    </Reveal>
  );
};
