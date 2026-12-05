"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";
import { issuerLine, type Certificate } from "@/data/certificates";

interface CertificateModalProps {
  cert: Certificate;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${cert.officialTitle} certificate`}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-[#232323] bg-[#0E0E0E] font-mono shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#232323] bg-[#141414] px-4 py-2.5">
          <span className="truncate text-xs text-[#6A9955]">{`// certs/${cert.id}`}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="focus-ring rounded p-1 text-[#9A9A9A] transition-colors hover:text-[#F2B705] motion-reduce:transition-none"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-black p-3">
          {imageFailed ? (
            <div
              className="flex h-40 w-40 items-center justify-center rounded border border-[#2A2A2A] bg-[#141414] text-3xl font-bold text-[#F2B705]"
              aria-hidden="true"
            >
              {cert.monogram}
            </div>
          ) : (
            <Image
              src={cert.image}
              alt={`${cert.officialTitle} certificate, ${cert.partner ?? cert.issuer}`}
              width={1200}
              height={850}
              sizes="(min-width: 768px) 768px, 100vw"
              onError={() => setImageFailed(true)}
              className="h-auto max-h-[68vh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        <div className="flex flex-col gap-2 border-t border-[#232323] px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-0.5">
            <p className="font-sans text-sm font-semibold text-[#EDEEE9]">{cert.officialTitle}</p>
            <p className="text-[#9A9A9A]">
              {issuerLine(cert)} · {cert.issueDate}
            </p>
          </div>
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex shrink-0 items-center gap-1 font-semibold text-[#4FA8E0] hover:underline"
          >
            View credential <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CertificateModal;
