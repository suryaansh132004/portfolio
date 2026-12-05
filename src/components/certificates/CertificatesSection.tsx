"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certCategories, certificates, issuerLine, type Certificate } from "@/data/certificates";
import { Reveal } from "@/components/ui/Reveal";

// Lazy: the lightbox code is only fetched when a thumbnail is opened.
const CertificateModal = dynamic(() => import("@/components/certificates/CertificateModal"));

const Monogram: React.FC<{ text: string; large?: boolean }> = ({ text, large = false }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded border border-[#2A2A2A] bg-[#141414] font-bold text-[#F2B705] ${
      large ? "h-full w-full text-3xl" : "h-10 min-w-10 px-1.5 text-xs"
    }`}
    aria-hidden="true"
  >
    {text}
  </span>
);

const CertCard: React.FC<{
  cert: Certificate;
  highlighted: boolean;
  onOpen: (c: Certificate) => void;
}> = ({ cert, highlighted, onOpen }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      id={`cert-${cert.id}`}
      className={`group flex h-full scroll-mt-28 flex-col overflow-hidden rounded border bg-[#0E0E0E] transition-[transform,border-color,box-shadow] duration-200 motion-reduce:transition-none hover:-translate-y-1 hover:border-[#F2B705]/70 hover:shadow-[0_0_18px_rgba(242,183,5,0.18)] focus-within:border-[#F2B705]/70 ${
        highlighted ? "border-[#F2B705] shadow-[0_0_18px_rgba(242,183,5,0.3)]" : "border-[#232323]"
      }`}
    >
      {/* Thumbnail (4:3). Falls back to the monogram if the image is missing. */}
      <button
        type="button"
        onClick={() => onOpen(cert)}
        aria-haspopup="dialog"
        aria-label={`Preview ${cert.officialTitle} certificate`}
        className="focus-ring relative m-3 mb-0 block aspect-[4/3] overflow-hidden rounded border border-[#232323] bg-[#141414]"
      >
        {imageFailed ? (
          <Monogram text={cert.monogram} large />
        ) : (
          <Image
            src={cert.image}
            alt={`${cert.officialTitle} certificate, ${cert.partner ?? cert.issuer}`}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
            onError={() => setImageFailed(true)}
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        )}
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start gap-3">
          <Monogram text={cert.monogram} />
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="font-sans text-base font-semibold leading-snug text-[#EDEEE9]">{cert.title}</h3>
            <p className="text-[11px] text-[#9A9A9A]">
              {issuerLine(cert)} · {cert.issueDate}
            </p>
          </div>
          {cert.type === "coursera" ? (
            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[#4FA8E0]">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> verified
            </span>
          ) : (
            <span className="shrink-0 rounded border border-[#2A2A2A] px-1.5 py-0.5 text-[10px] text-[#9A9A9A]">
              completion cert
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {cert.tags.map((t) => (
            <span
              key={t}
              className="rounded border border-[#232323] bg-[#141414] px-2 py-0.5 text-[10px] text-[#7FA599]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-[#191919] px-4 py-2.5 text-[11px]">
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1 font-semibold text-[#4FA8E0] hover:underline"
        >
          View credential <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export const CertificatesSection: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<Certificate | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  const visible = certificates.filter((c) => filter === "All" || c.category === filter);
  const close = useCallback(() => setOpen(null), []);

  // Other sections (About chips, skills-matrix cert tags) ask us to jump to a card.
  useEffect(() => {
    const onGoto = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setFilter("All");
      setHighlightId(id);
      window.setTimeout(() => {
        document.getElementById(`cert-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 60);
      window.setTimeout(() => setHighlightId((cur) => (cur === id ? null : cur)), 2200);
    };
    window.addEventListener("goto-cert", onGoto);
    return () => window.removeEventListener("goto-cert", onGoto);
  }, []);

  return (
    <Reveal>
      <section id="certificates" className="space-y-6 pt-2 pb-8 border-b border-[#232323]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
            <span>{"// certificates.json"}</span>
          </div>
          <span className="font-mono text-[11px] text-[#9A9A9A]" aria-live="polite">
            {visible.length} {visible.length === 1 ? "credential" : "credentials"}
          </span>
        </div>

        {/* Filter chips: generated from the categories present in the data */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 font-mono text-[11px]"
          role="group"
          aria-label="Filter certificates"
        >
          {["All", ...certCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`focus-ring px-2.5 py-0.5 rounded transition-colors motion-reduce:transition-none whitespace-nowrap border ${
                filter === cat
                  ? "bg-[#4FA8E0]/10 text-[#4FA8E0] border-[#4FA8E0] font-semibold"
                  : "bg-[#141414] text-[#9A9A9A] border-[#232323] hover:text-[#CBD3CC] hover:border-[#3a3a3a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-4 font-mono sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert) => (
            <li key={cert.id} className="min-w-0">
              <CertCard cert={cert} highlighted={highlightId === cert.id} onOpen={setOpen} />
            </li>
          ))}
        </ul>

        {open && <CertificateModal cert={open} onClose={close} />}
      </section>
    </Reveal>
  );
};
