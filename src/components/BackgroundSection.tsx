"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function BackgroundSection() {
  const { experience, education } = portfolioData;

  return (
    <section
      id="background"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="03"
            label="Background"
            title="Experience & Education"
            description="Work experience and chronological academic background."
          />
        </RevealOnScroll>

        {/* Experience Log Cards */}
        {experience.length > 0 && (
          <div>
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0a101f] uppercase dark:text-[#edf4ff]">
              <Briefcase className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Experience</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {experience.map((exp, idx) => (
                <RevealOnScroll key={exp.role} variant="box3d" delayMs={idx * 75}>
                  <div className="card-lift tech-panel h-full rounded-xl border border-slate-900/10 p-5 hover:border-cyan-500/60 dark:border-cyan-400/18 dark:hover:border-cyan-400/60">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#0a101f] dark:text-[#edf4ff]">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                        Experience {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {exp.summary ? (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#4b5870] sm:text-sm dark:text-[#8496b2]">
                        {exp.summary}
                      </p>
                    ) : null}
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        )}

        {/* Education Circuit Timeline */}
        <RevealOnScroll variant="sheet3d" className="mt-8" delayMs={60}>
          <div id="education" className="scroll-mt-20 lg:scroll-mt-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0a101f] uppercase dark:text-[#edf4ff]">
                <GraduationCap className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Education</span>
              </span>
              <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                2010 — 2026
              </span>
            </div>

            <div className="tech-panel overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/18">
              <div className="divide-y divide-slate-900/8 dark:divide-cyan-400/10">
                {education.map((edu, idx) => (
                  <div
                    key={`${edu.school}-${edu.period}`}
                    className="grid grid-cols-1 gap-1.5 px-5 py-4 transition-colors hover:bg-cyan-500/[0.03] sm:grid-cols-12 sm:items-center sm:gap-4 dark:hover:bg-cyan-400/[0.04]"
                  >
                    <div className="flex items-center gap-2.5 sm:col-span-3">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          idx === 0
                            ? "bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
                            : "bg-slate-400/50 dark:bg-slate-600"
                        }`}
                      />
                      <span
                        className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          idx === 0
                            ? "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300"
                            : "bg-slate-900/[0.05] text-[#4b5870] dark:bg-white/[0.06] dark:text-[#8496b2]"
                        }`}
                      >
                        {edu.level}
                      </span>
                    </div>

                    <div className="sm:col-span-6">
                      <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                        {edu.school}
                      </div>
                      {edu.program ? (
                        <div className="mt-0.5 text-xs font-medium text-cyan-700 dark:text-cyan-400">
                          {edu.program}
                        </div>
                      ) : null}
                      <div className="mt-0.5 text-xs text-[#4b5870] dark:text-[#8496b2]">
                        {edu.address}
                      </div>
                    </div>

                    <div className="font-mono text-xs text-[#4b5870] sm:col-span-3 sm:text-right dark:text-[#8496b2]">
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
