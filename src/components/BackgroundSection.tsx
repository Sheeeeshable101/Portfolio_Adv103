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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="03"
            label="Experience & Education"
            title="Background"
            description="Work roles and academic progression from 2010 to 2026."
          />
        </RevealOnScroll>

        {/* Scalable Experience Cards */}
        {experience.length > 0 && (
          <div>
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0d1117] uppercase dark:text-[#f0f6fc]">
              <Briefcase className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Experience</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {experience.map((exp, idx) => (
                <div
                  key={exp.role}
                  className="card-lift tech-panel rounded-xl border border-slate-900/10 p-5 hover:border-emerald-500/50 dark:border-white/[0.08] dark:hover:border-emerald-400/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#0d1117] dark:text-[#f0f6fc]">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#57606a] sm:text-sm dark:text-[#8b949e]">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scalable Education Ledger */}
        <RevealOnScroll className="mt-10" delayMs={60}>
          <div id="education" className="scroll-mt-20">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0d1117] uppercase dark:text-[#f0f6fc]">
                <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Education</span>
              </span>
              <span className="font-mono text-[11px] text-[#57606a] dark:text-[#8b949e]">
                2010 — 2026
              </span>
            </div>

            <div className="tech-panel overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/[0.08]">
              <div className="divide-y divide-slate-900/8 dark:divide-white/[0.06]">
                {education.map((edu, idx) => (
                  <div
                    key={`${edu.school}-${edu.period}`}
                    className="grid grid-cols-1 gap-1.5 px-5 py-4 transition-colors hover:bg-slate-900/[0.02] sm:grid-cols-12 sm:items-center sm:gap-4 dark:hover:bg-white/[0.02]"
                  >
                    <div className="sm:col-span-2">
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          idx === 0
                            ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                            : "bg-slate-900/[0.05] text-[#57606a] dark:bg-white/[0.06] dark:text-[#8b949e]"
                        }`}
                      >
                        {edu.level}
                      </span>
                    </div>

                    <div className="sm:col-span-7">
                      <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#0d1117] dark:text-[#f0f6fc]">
                        {edu.school}
                      </div>
                      {edu.program ? (
                        <div className="mt-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {edu.program}
                        </div>
                      ) : null}
                      <div className="mt-0.5 text-xs text-[#57606a] dark:text-[#8b949e]">
                        {edu.address}
                      </div>
                    </div>

                    <div className="font-mono text-xs text-[#57606a] sm:col-span-3 sm:text-right dark:text-[#8b949e]">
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
