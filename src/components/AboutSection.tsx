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
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
import { usePortfolio } from "./PortfolioContext";
import { RevealOnScroll } from "./RevealOnScroll";
import { TechStack3D } from "./TechStack3D";

export function AboutSection() {
  const { personal, about, techStack, experience, education } = portfolioData;
  const { openPrintCv } = usePortfolio();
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
    { label: "Track", value: personal.role },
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
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          index="01"
          crumb="About & CV"
          title={about.heading}
          description="Profile, tech stack, experience, and educational background."
          aside={
            <button
              type="button"
              onClick={openPrintCv}
              className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-purple-500"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save CV</span>
            </button>
          }
        />

        {/* Row 1: Overview + Experience | Curriculum Vitae */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-2xl border border-purple-950/10 p-6 dark:border-white/10">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-purple-600 uppercase dark:text-purple-400">
                Overview
              </div>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#3a334d] sm:text-[15px] dark:text-[#d1c8e6]">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {experience.length > 0 && (
              <div className="surface-card rounded-2xl border border-purple-950/10 p-6 dark:border-white/10">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#120d21] uppercase dark:text-white">
                  <Briefcase className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  Experience
                </div>
                <div className="mt-4 divide-y divide-purple-950/8 dark:divide-white/8">
                  {experience.map((exp, idx) => (
                    <div key={exp.role} className={idx === 0 ? "pb-4" : "pt-4"}>
                      <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#120d21] dark:text-white">
                        {exp.role}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5a5270] sm:text-sm dark:text-[#a89ec0]">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 dark:border-white/10">
              <div className="flex items-center justify-between border-b border-purple-950/10 bg-[#f7f5fc] px-5 py-3.5 font-mono text-[11px] tracking-[0.14em] text-[#5a5270] uppercase dark:border-white/10 dark:bg-white/[0.03] dark:text-[#c4b8df]">
                <span className="inline-flex items-center gap-2">
                  <UserCheck className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  Curriculum Vitae
                </span>
                <span className="rounded-full bg-purple-600/12 px-2.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                  BSIT · HCDC
                </span>
              </div>

              <dl className="divide-y divide-purple-950/8 dark:divide-white/8">
                {primaryDossier.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-[11px] tracking-wider text-[#5a5270] uppercase sm:col-span-4 dark:text-[#a89ec0]">
                      {row.label}
                    </dt>
                    <dd className="break-words text-sm font-medium text-[#120d21] sm:col-span-8 dark:text-white">
                      {row.href ? (
                        <a
                          href={row.href}
                          className="link-slide hover:text-purple-600 dark:hover:text-purple-400"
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

              <div className="border-t border-purple-950/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCvDetails((prev) => !prev)}
                  aria-expanded={showCvDetails}
                  className="group flex w-full items-center justify-between bg-[#f7f5fc] px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#120d21] uppercase transition-colors hover:text-purple-600 dark:bg-white/[0.03] dark:text-[#d1c8e6] dark:hover:text-purple-400"
                >
                  <span>
                    {showCvDetails ? "Hide Personal Data" : "Show Personal Data"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      showCvDetails ? "rotate-180" : "group-hover:translate-y-0.5"
                    }`}
                  />
                </button>

                {showCvDetails && (
                  <dl className="animate-fade-up divide-y divide-purple-950/8 border-t border-purple-950/8 dark:divide-white/8 dark:border-white/8">
                    {personal.cvDetails.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 px-5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="font-mono text-[10px] tracking-wider text-[#5a5270] uppercase sm:col-span-4 dark:text-[#a89ec0]">
                          {row.label}
                        </dt>
                        <dd className="text-xs font-medium text-[#120d21] sm:col-span-8 dark:text-white">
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

        {/* Row 2: Full-Width 5-Column 3D Tech Stack */}
        <RevealOnScroll className="mt-12" delayMs={60}>
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#120d21] uppercase dark:text-white">
              <Code2 className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
              Tech Stack
            </span>
            <span className="font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
              {String(techStack.length).padStart(2, "0")} TOOLS
            </span>
          </div>
          <TechStack3D items={techStack} />
        </RevealOnScroll>

        {/* Row 3: Education */}
        <RevealOnScroll className="mt-12" delayMs={80}>
          <div className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-950/10 bg-[#f7f5fc] px-5 py-3.5 sm:px-6 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#120d21] uppercase dark:text-white">
                <GraduationCap className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                Education
              </span>
              <span className="font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                2010 — 2026
              </span>
            </div>

            <div className="divide-y divide-purple-950/8 dark:divide-white/8">
              {education.map((edu, idx) => (
                <div
                  key={`${edu.school}-${edu.period}`}
                  className="grid grid-cols-1 gap-2 px-5 py-4 transition-colors hover:bg-purple-600/[0.03] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-6 dark:hover:bg-purple-500/[0.05]"
                >
                  <div className="sm:col-span-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                        idx === 0
                          ? "bg-purple-600/12 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300"
                          : "bg-purple-950/[0.06] text-[#5a5270] dark:bg-white/10 dark:text-[#a89ec0]"
                      }`}
                    >
                      {edu.level}
                    </span>
                  </div>

                  <div className="sm:col-span-7">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#120d21] sm:text-base dark:text-white">
                      {edu.school}
                    </div>
                    {edu.program ? (
                      <div className="mt-0.5 text-xs font-medium text-purple-700 sm:text-sm dark:text-purple-400">
                        {edu.program}
                      </div>
                    ) : null}
                    <div className="mt-0.5 text-xs text-[#5a5270] dark:text-[#a89ec0]">
                      {edu.address}
                    </div>
                  </div>

                  <div className="font-mono text-xs font-medium text-[#5a5270] sm:col-span-3 sm:text-right dark:text-[#a89ec0]">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        <PageNav
          prev={{ href: "/", label: "Home" }}
          next={{ href: "/jairosoft", label: "Jairosoft Inc.", caption: "Visit 01" }}
        />
      </div>
    </section>
  );
}
