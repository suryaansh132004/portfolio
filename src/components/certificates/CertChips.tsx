"use client";

import React from "react";
import { FileCheck } from "lucide-react";
import { certificates, goToCert } from "@/data/certificates";

/** "verified_certifications" chip row, generated from the certificates data. */
export const CertChips: React.FC = () => (
  <div className="flex flex-wrap gap-2">
    {certificates.map((cert) => (
      <button
        key={cert.id}
        type="button"
        onClick={() => goToCert(cert.id)}
        title={`Jump to ${cert.officialTitle}`}
        className="focus-ring inline-flex items-center gap-1.5 bg-[#141414] border border-[#232323] text-[#CBD3CC] px-2.5 py-1 rounded text-[11px] transition-colors hover:border-[#4FA8E0] hover:text-[#4FA8E0] motion-reduce:transition-none"
      >
        <FileCheck className="w-3.5 h-3.5 text-[#4FA8E0]" aria-hidden="true" />
        <span>{cert.title}</span>
      </button>
    ))}
  </div>
);
