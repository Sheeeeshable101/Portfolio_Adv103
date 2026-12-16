"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  ChevronDown,
  Code2,
  GraduationCap,
  Printer,
  UserCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";
import { TechStack3D } from "./TechStack3D";

interface AboutSectionProps {
  onOpenPrintCv: () => void;
}

export function AboutSection({ onOpenPrintCv }: AboutSectionProps) {
  const { personal, about, techStack, experience, education } = portfolioData;
  const [localTime, setLocalTime] = useState<string>("--:--:--");
  const [showCvDetails, setShowCvDetails] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: personal.timezone || "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [personal.timezone]);

  const primaryDossier = [
    { label: "Full Name", value: personal.fullName },
    { label: "Goal / Track", value: personal.role },
    { label: "Contact No.", value: personal.phone, href: `tel:${personal.phone}` },
    { label: "Personal Email", value: personal.email, href: `mailto:${personal.email}` },
    {
      label: "School Email",
      value: personal.schoolEmail,
      href: `mailto:${personal.schoolEmail}`,
    },
    { label: "Local Time", value: `${localTime} (${personal.timezoneLabel})` },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            index="01"
            label="Profile & Curriculum Vitae"
            title={about.heading}
            aside={
              <button
                type="button"
                onClick={onOpenPrintCv}
                className="btn-tactile inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:from-sky-500 hover:to-indigo-500 dark:from-sky-400 dark:to-indigo-400 dark:text-slate-950"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save CV (PDF)</span>
              </button>
            }
          />
        </RevealOnScroll>

        {/* Row 1 */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <RevealOnScroll className="space-y-8 lg:col-span-6" delayMs={60}>
            <div>
              <div className="mb-3 font-mono text-[11px] tracking-[0.16em] text-sky-600 uppercase dark:text-sky-400">
                Biography
              </div>
              <div className="space-y-4 text-base leading-[1.78] text-slate-700 dark:text-slate-300">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Interactive 3D Tech Stack */}
            <div className="border-t border-slate-900/10 pt-6 dark:border-white/10">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
                  <Code2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  Tech Stack
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {String(techStack.length).padStart(2, "0")} TOOLS · 3D INTERACTIVE
                </span>
              </div>
              <TechStack3D items={techStack} />
            </div>

            {/* Experience Card */}
            {experience.length > 0 && (
              <div className="border-t border-slate-900/10 pt-6 dark:border-white/10">
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
                  <Briefcase className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Experience
                </div>
                <div className="space-y-3">
                  {experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="card-lift surface-glass rounded-2xl border border-slate-900/12 p-5 hover:border-emerald-500/45 dark:border-white/12 dark:hover:border-emerald-400/45"
                    >
                      <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-slate-950 dark:text-white">
                        {exp.role}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </RevealOnScroll>

          {/* Right Column: Personal Dossier + Expandable CV */}
          <RevealOnScroll className="lg:col-span-6" delayMs={120}>
            <div className="card-lift surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-sky-500/40 dark:border-white/12 dark:hover:border-sky-400/40">
              <div className="flex items-center justify-between border-b border-slate-900/10 bg-slate-100/80 px-5 py-3.5 font-mono text-[11px] tracking-[0.14em] text-slate-600 uppercase dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <UserCheck className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  Curriculum Vitae Profile
                </span>
                <span className="rounded-full bg-gradient-to-r from-sky-500/15 to-indigo-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                  BSIT · HCDC
                </span>
              </div>

              <dl className="divide-y divide-slate-900/8 dark:divide-white/8">
                {primaryDossier.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3 transition-colors hover:bg-sky-500/[0.03] sm:grid-cols-12 sm:items-baseline sm:gap-4 dark:hover:bg-sky-400/[0.04]"
                  >
                    <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="break-words text-sm font-medium text-slate-900 sm:col-span-8 dark:text-slate-100">
                      {row.href ? (
                        <a
                          href={row.href}
                          className="link-slide hover:text-sky-600 dark:hover:text-sky-400"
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

              {/* Expandable Full Personal Data from CV */}
              <div className="border-t border-slate-900/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCvDetails((prev) => !prev)}
                  aria-expanded={showCvDetails}
                  className="group flex w-full items-center justify-between bg-slate-50/90 px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-700 uppercase transition-colors hover:bg-sky-500/10 hover:text-sky-700 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
                >
                  <span>
                    {showCvDetails
                      ? "Hide Additional CV Personal Data"
                      : "View Full CV Personal Data"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      showCvDetails ? "rotate-180" : "group-hover:translate-y-0.5"
                    }`}
                  />
                </button>

                {showCvDetails && (
                  <dl className="animate-fade-up divide-y divide-slate-900/8 border-t border-slate-900/8 dark:divide-white/8 dark:border-white/8">
                    {personal.cvDetails.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 px-5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="font-mono text-[10px] tracking-wider text-slate-500 uppercase sm:col-span-4">
                          {row.label}
                        </dt>
                        <dd className="text-xs font-medium text-slate-800 sm:col-span-8 dark:text-slate-200">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Row 2: Educational Background Timeline */}
        <RevealOnScroll delayMs={100}>
          <div
            id="education"
            className="card-lift surface-glass mt-14 scroll-mt-24 overflow-hidden rounded-2xl border border-slate-900/12 hover:border-sky-500/40 dark:border-white/12 dark:hover:border-sky-400/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 bg-slate-100/80 px-5 py-3.5 sm:px-6 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-slate-800 uppercase dark:text-slate-200">
                <GraduationCap className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Educational Background
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                2010 — 2026
              </span>
            </div>

            <div className="divide-y divide-slate-900/8 dark:divide-white/8">
              {education.map((edu, idx) => (
                <div
                  key={`${edu.school}-${edu.period}`}
                  className="group grid grid-cols-1 gap-2 px-5 py-4 transition-all duration-200 hover:bg-sky-500/[0.04] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-6 dark:hover:bg-sky-400/[0.05]"
                >
                  <div className="sm:col-span-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase transition-transform duration-200 group-hover:translate-x-0.5 ${
                        idx === 0
                          ? "bg-gradient-to-r from-sky-500/15 to-indigo-500/15 text-sky-700 dark:text-sky-300"
                          : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-400"
                      }`}
                    >
                      {edu.level}
                    </span>
                  </div>

                  <div className="transition-transform duration-200 group-hover:translate-x-1 sm:col-span-7">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-slate-950 sm:text-base dark:text-white">
                      {edu.school}
                    </div>
                    {edu.program ? (
                      <div className="mt-0.5 text-xs font-medium text-sky-700 sm:text-sm dark:text-sky-400">
                        {edu.program}
                      </div>
                    ) : null}
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {edu.address}
                    </div>
                  </div>

                  <div className="font-mono text-xs font-medium text-slate-600 sm:col-span-3 sm:text-right dark:text-slate-400">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
