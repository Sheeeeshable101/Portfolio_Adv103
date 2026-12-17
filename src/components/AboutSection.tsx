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
    { label: "full_name", value: personal.fullName },
    { label: "program", value: "BS in Information Technology (HCDC)" },
    { label: "track", value: "Aspiring Developer" },
    { label: "phone", value: personal.phone, href: `tel:${personal.phone}` },
    { label: "personal_email", value: personal.email, href: `mailto:${personal.email}` },
    {
      label: "school_email",
      value: personal.schoolEmail,
      href: `mailto:${personal.schoolEmail}`,
    },
    { label: "location", value: `${personal.shortLocation} (${personal.timezoneLabel})` },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="01"
            label="profile.cv"
            title={about.heading}
            description="Student profile and structured curriculum vitae."
            aside={
              <button
                type="button"
                onClick={openPrintCv}
                className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-slate-900/12 bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#0a101f] hover:border-cyan-500 hover:text-cyan-700 dark:border-cyan-400/20 dark:bg-[#0b111d] dark:text-[#edf4ff] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <Printer className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Print CV</span>
              </button>
            }
          />
        </RevealOnScroll>

        <div className="space-y-6">
          <div className="space-y-3 text-sm leading-relaxed text-[#253045] sm:text-[15px] dark:text-[#c9d6ea]">
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Tech Spec Dossier Panel */}
          <div className="tech-panel tech-brackets overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/18">
            <div className="flex items-center justify-between border-b border-slate-900/8 bg-[#e9eff7] px-5 py-3 font-mono text-[11px] text-[#4b5870] dark:border-cyan-400/15 dark:bg-[#0e1626] dark:text-[#8496b2]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                <span>curriculum_vitae.json</span>
              </span>
              <span className="text-cyan-700 dark:text-cyan-400">BSIT · HCDC</span>
            </div>

            <dl className="grid grid-cols-1 divide-y divide-slate-900/8 sm:grid-cols-2 sm:divide-y-0 dark:divide-cyan-400/10">
              {primaryDossier.map((row) => (
                <div
                  key={row.label}
                  className="border-slate-900/8 px-5 py-3.5 sm:border-b sm:odd:border-r dark:border-cyan-400/10"
                >
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-cyan-700 uppercase dark:text-cyan-400/90">
                    {row.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#0a101f] dark:text-[#edf4ff]">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="link-slide hover:text-cyan-700 dark:hover:text-cyan-300"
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

            <div className="border-t border-slate-900/8 dark:border-cyan-400/14">
              <button
                type="button"
                onClick={() => setShowCvDetails((prev) => !prev)}
                aria-expanded={showCvDetails}
                className="group flex w-full items-center justify-between bg-[#e9eff7]/70 px-5 py-3 font-mono text-[11px] font-medium text-[#0a101f] transition-colors hover:text-cyan-700 dark:bg-[#0e1626]/80 dark:text-[#c9d6ea] dark:hover:text-cyan-300"
              >
                <span>
                  {showCvDetails ? "− collapse personal_data[]" : "+ expand personal_data[]"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showCvDetails ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                />
              </button>

              {showCvDetails && (
                <dl className="animate-fade-up grid grid-cols-1 divide-y divide-slate-900/8 border-t border-slate-900/8 sm:grid-cols-3 sm:divide-y-0 dark:divide-cyan-400/10 dark:border-cyan-400/14">
                  {personal.cvDetails.map((row) => (
                    <div
                      key={row.label}
                      className="border-slate-900/8 px-5 py-3 sm:border-r sm:border-b dark:border-cyan-400/10"
                    >
                      <dt className="font-mono text-[10px] tracking-wider text-[#4b5870] uppercase dark:text-[#8496b2]">
                        {row.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-medium text-[#0a101f] dark:text-[#edf4ff]">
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
