"use client";

import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface PrintCvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrintCvModal({ isOpen, onClose }: PrintCvModalProps) {
  const { personal, techStack, experience, education, tourJournals, tourCertificates } =
    portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Printable Curriculum Vitae"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="animate-modal-3d flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-slate-900 shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-slate-950">
              Curriculum Vitae — Print / PDF View
            </div>
            <div className="font-mono text-[11px] text-slate-500">
              Choose &ldquo;Save as PDF&rdquo; in the print dialog to export
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:text-slate-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="print-only-cv flex-1 overflow-y-auto bg-white p-7 text-slate-900 sm:p-10 print:overflow-visible print:p-4">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {personal.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-sky-700">{personal.role}</p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600">
              <span>{personal.shortLocation}</span>
              <span>·</span>
              <span>{personal.phone}</span>
              <span>·</span>
              <span>{personal.email}</span>
              <span>·</span>
              <span>{personal.schoolEmail}</span>
            </div>
          </div>

          {/* Tech Stack & Experience */}
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
                Tech Stack
              </h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {techStack.map((item) => (
                  <span
                    key={item.name}
                    className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-800"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
                Experience
              </h2>
              {experience.map((exp) => (
                <div key={exp.role} className="mt-2">
                  <div className="text-sm font-bold text-slate-950">{exp.role}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Data */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h2 className="font-mono text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
              Personal Data
            </h2>
            <dl className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
              {personal.cvDetails.map((row) => (
                <div key={row.label} className="flex justify-between gap-2 border-b border-slate-100 py-1">
                  <dt className="font-medium text-slate-500">{row.label}</dt>
                  <dd className="text-right font-semibold text-slate-900">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Educational Background */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h2 className="font-mono text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
              Educational Background
            </h2>
            <div className="mt-2.5 space-y-3">
              {education.map((edu) => (
                <div
                  key={`${edu.school}-${edu.period}`}
                  className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <span className="mr-2 font-mono text-[10px] font-semibold tracking-wider text-sky-700 uppercase">
                      [{edu.level}]
                    </span>
                    <span className="text-sm font-bold text-slate-950">{edu.school}</span>
                    {edu.program ? (
                      <div className="text-xs font-medium text-slate-700">
                        {edu.program}
                      </div>
                    ) : null}
                    <div className="text-[11px] text-slate-500">{edu.address}</div>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-slate-600">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Tour & Certifications */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h2 className="font-mono text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase">
              Educational Tour &amp; Credentials
            </h2>
            <div className="mt-2 space-y-1.5 text-xs text-slate-700">
              {tourCertificates.map((cert) => (
                <p key={cert.id}>
                  <strong className="text-slate-950">{cert.title}</strong> — {cert.issuer} (
                  {cert.date}) · Companies visited:{" "}
                  {tourJournals.map((j) => j.title).join(", ")}.
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
