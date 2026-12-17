"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Printer } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";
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
    { label: "Program", value: "BS in Information Technology (HCDC)" },
    { label: "Goal", value: "Aspiring Developer" },
    { label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
    { label: "Personal Email", value: personal.email, href: `mailto:${personal.email}` },
    {
      label: "School Email",
      value: personal.schoolEmail,
      href: `mailto:${personal.schoolEmail}`,
    },
    { label: "Local Time", value: `${localTime} (${personal.timezoneLabel})` },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-purple-950/10 py-16 sm:py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="01"
            label="Profile & CV"
            title={about.heading}
            description="Academic profile, work experience, technical foundation, and curriculum vitae."
            aside={
              <button
                type="button"
                onClick={openPrintCv}
                className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-purple-500"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save CV (PDF)</span>
              </button>
            }
          />
        </RevealOnScroll>

        {/* Summary & Experience | Curriculum Vitae */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                Summary
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#3a334d] sm:text-[15px] dark:text-[#d1c8e6]">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {experience.length > 0 && (
              <div className="border-t border-purple-950/10 pt-7 dark:border-white/10">
                <h3 className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                  Experience
                </h3>
                <div className="mt-4 space-y-5">
                  {experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="border-l-2 border-purple-600/50 pl-4 dark:border-purple-500/60"
                    >
                      <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#120d21] dark:text-white">
                        {exp.role}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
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
              <div className="flex items-center justify-between border-b border-purple-950/8 px-6 py-4 dark:border-white/8">
                <h3 className="text-sm font-semibold text-[#120d21] dark:text-white">
                  Curriculum Vitae
                </h3>
                <span className="font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                  {personal.shortLocation}
                </span>
              </div>

              <dl className="divide-y divide-purple-950/8 dark:divide-white/8">
                {primaryDossier.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-[#5a5270] sm:col-span-4 dark:text-[#a89ec0]">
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
                  className="group flex w-full items-center justify-between bg-[#f7f5fc] px-6 py-3.5 text-xs font-medium text-[#120d21] transition-colors hover:text-purple-600 dark:bg-[#0e091b] dark:text-[#d1c8e6] dark:hover:text-purple-400"
                >
                  <span>
                    {showCvDetails ? "Hide Additional Personal Data" : "Show Additional Personal Data"}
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
                        className="grid grid-cols-1 gap-1 px-6 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="text-xs text-[#5a5270] sm:col-span-4 dark:text-[#a89ec0]">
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

        {/* Technical Skills (5-Column Symmetrical 3D Tech Stack) */}
        <RevealOnScroll
          className="mt-14 border-t border-purple-950/10 pt-10 dark:border-white/10"
          delayMs={50}
        >
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] dark:text-white">
              Technical Skills
            </h3>
            <span className="font-mono text-xs text-[#5a5270] dark:text-[#a89ec0]">
              {techStack.length} Core Technologies
            </span>
          </div>
          <TechStack3D items={techStack} />
        </RevealOnScroll>

        {/* Education Timeline */}
        <RevealOnScroll
          className="mt-14 border-t border-purple-950/10 pt-10 dark:border-white/10"
          delayMs={70}
        >
          <div id="education" className="scroll-mt-24">
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] dark:text-white">
                Education
              </h3>
              <span className="font-mono text-xs text-[#5a5270] dark:text-[#a89ec0]">
                2010 — 2026
              </span>
            </div>

            <div className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 dark:border-white/10">
              <div className="divide-y divide-purple-950/8 dark:divide-white/8">
                {education.map((edu, idx) => (
                  <div
                    key={`${edu.school}-${edu.period}`}
                    className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="sm:col-span-2">
                      <span
                        className={`inline-block rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          idx === 0
                            ? "bg-purple-600/12 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300"
                            : "bg-purple-950/[0.05] text-[#5a5270] dark:bg-white/[0.06] dark:text-[#a89ec0]"
                        }`}
                      >
                        {edu.level}
                      </span>
                    </div>

                    <div className="sm:col-span-7">
                      <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#120d21] sm:text-base dark:text-white">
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

                    <div className="font-mono text-xs text-[#5a5270] sm:col-span-3 sm:text-right dark:text-[#a89ec0]">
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
