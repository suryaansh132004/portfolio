import Link from "next/link";
import { IDEShell } from "@/components/ide/IDEShell";
import { Terminal, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <IDEShell>
      <div className="space-y-6 py-8 font-mono">
        {/* Terminal Line 1: $ cd /requested-page */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#7FA599]">
            <Terminal className="w-4 h-4 text-[#7FA599]" />
            <span>$ cd /requested-page</span>
          </div>
          <p className="text-xs text-[#E24B4A] pl-6">
            bash: cd: no such file or directory
          </p>
        </div>

        {/* Terminal Line 2: $ node build.js */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#7FA599]">
            <Terminal className="w-4 h-4 text-[#7FA599]" />
            <span>$ node build.js</span>
          </div>

          {/* Fake Stack Trace Block */}
          <div className="bg-[#0E0E0E] border border-[#232323] p-4 rounded space-y-2 max-w-xl text-xs">
            <p className="text-[#E24B4A] font-semibold">
              Error: Page404NotFound
            </p>
            <div className="text-[#6A6A6A] space-y-0.5 pl-4 text-[11px]">
              <p>at Router.resolve (/app/router.ts:12)</p>
              <p>at App.render (/app/main.ts:4)</p>
              <p>at Object.&lt;anonymous&gt; (/app/index.ts:1)</p>
            </div>
          </div>
        </div>

        {/* Large 404 Heading & Dry Copy */}
        <div className="space-y-3 pt-4">
          <h1 className="text-6xl sm:text-7xl font-bold text-[#EDEEE9] tracking-tight">
            404
          </h1>
          <p className="text-xs sm:text-sm text-[#CBD3CC] max-w-md leading-relaxed">
            this route doesn&apos;t exist &mdash; probably a typo, not a bug. probably.
          </p>
        </div>

        {/* CTA Button: ./go-home */}
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F2B705] text-[#000000] font-mono text-xs sm:text-sm font-bold rounded hover:bg-[#d9a404] transition-colors shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>./go-home</span>
          </Link>
        </div>
      </div>
    </IDEShell>
  );
}
