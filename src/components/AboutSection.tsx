"use client";

import { useState } from "react";
import { ChevronDown, Printer } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  const { personal, about } = portfolioData;
  const { openPrintCv } = usePortfolio();
  const [showCvDetails, setShowCvDetails] = useState(false);

  const primaryDossier = [
    { label: "Full Name", value: personal.fullName },
    { label: "Program", value: "BS in Information Technology (HCDC)" },
    { label: "Track", value: "Aspiring Developer" },
    { label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { label: "Personal Email", value: personal.email, href: `mailto:${personal.email}` },
    {
      label: "School Email",
      value: personal.schoolEmail,
      href: `mailto:${personal.schoolEmail}`,
    },
    { label: "Location", value: `${personal.shortLocation} (${personal.timezoneLabel})` },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="01"
            label="Profile & CV"
            title={about.heading}
            description="Student profile and structured curriculum vitae."
            aside={
              <button
                type="button"
                onClick={openPrintCv}
                className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-slate-900/12 bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#0d1117] hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/12 dark:bg-[#0f131a] dark:text-[#f0f6fc] dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
              >
                <Printer className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Print CV</span>
              </button>
            }
          />
        </RevealOnScroll>

        <div className="space-y-6">
          <div className="space-y-3 text-sm leading-relaxed text-[#24292f] sm:text-[15px] dark:text-[#c9d1d9]">
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Structured Technical Spec CV Table */}
          <div className="tech-panel overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/[0.08]">
            <div className="flex items-center justify-between border-b border-slate-900/8 bg-[#f6f8fa] px-5 py-3 font-mono text-[11px] text-[#57606a] dark:border-white/[0.08] dark:bg-[#151b24]/60 dark:text-[#8b949e]">
              <span>curriculum_vitae.json</span>
              <span className="text-emerald-700 dark:text-emerald-400">BSIT · HCDC</span>
            </div>

            <dl className="grid grid-cols-1 divide-y divide-slate-900/8 sm:grid-cols-2 sm:divide-y-0 dark:divide-white/[0.06]">
              {primaryDossier.map((row) => (
                <div
                  key={row.label}
                  className="border-slate-900/8 px-5 py-3.5 sm:border-b sm:odd:border-r dark:border-white/[0.06]"
                >
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[#57606a] uppercase dark:text-[#8b949e]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="link-slide hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-slate-900/8 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => setShowCvDetails((prev) => !prev)}
                aria-expanded={showCvDetails}
                className="group flex w-full items-center justify-between bg-[#f6f8fa] px-5 py-3 font-mono text-[11px] font-medium text-[#0d1117] transition-colors hover:text-emerald-700 dark:bg-[#151b24]/50 dark:text-[#c9d1d9] dark:hover:text-emerald-400"
              >
                <span>
                  {showCvDetails ? "Hide Personal Data" : "Expand Personal Data"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showCvDetails ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                />
              </button>

              {showCvDetails && (
                <dl className="animate-fade-up grid grid-cols-1 divide-y divide-slate-900/8 border-t border-slate-900/8 sm:grid-cols-3 sm:divide-y-0 dark:divide-white/[0.06] dark:border-white/[0.08]">
                  {personal.cvDetails.map((row) => (
                    <div
                      key={row.label}
                      className="border-slate-900/8 px-5 py-3 sm:border-r sm:border-b dark:border-white/[0.06]"
                    >
                      <dt className="font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]">
                        {row.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
