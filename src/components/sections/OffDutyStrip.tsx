import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  { label: "photography", note: "behind the camera", href: "/#photography" },
  { label: "gaming", note: "games.json", href: "/#misc" },
  { label: "basketball", note: "on the court (see readme)", href: "/#about" },
];

export const OffDutyStrip = () => (
  <Reveal>
    <section id="offduty" className="space-y-3 pt-2 pb-6 border-b border-[#232323]">
      <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
        <span>{"// off_duty.md"}</span>
      </div>
      <ul className="flex flex-wrap gap-2 font-mono text-xs">
        {items.map((it) => (
          <li key={it.label}>
            <Link
              href={it.href}
              className="focus-ring inline-flex items-center gap-2 rounded border border-[#232323] bg-[#141414] px-3 py-1.5 text-[#CBD3CC] transition-colors hover:border-[#4FA8E0] hover:text-[#4FA8E0] motion-reduce:transition-none"
            >
              <span className="font-semibold">{it.label}</span>
              <span className="text-[#8A8A8A]">· {it.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </Reveal>
);
