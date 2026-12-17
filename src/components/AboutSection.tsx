"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  const { personal, about } = portfolioData;
  const [showCvDetails, setShowCvDetails] = useState(false);

  const primaryDossier = [
    { label: "Full Name", value: personal.fullName },
    { label: "Program", value: "BS in Information Technology (HCDC)" },
    { label: "Career Goal", value: "Aspiring Developer" },
    { label: "Languages", value: personal.languages },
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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="01"
            label="Profile"
            title={about.heading}
            description="Student profile and structured curriculum vitae."
          />
        </RevealOnScroll>

        <div className="space-y-6">
          <RevealOnScroll variant="wipe" delayMs={40}>
            <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-[#253045] sm:text-[15px] dark:text-[#c9d6ea]">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </RevealOnScroll>

          {/* Razor-Clean Gap-Hairline CV Spec Table (Zero Double Borders, Zero Orphans) */}
          <RevealOnScroll variant="sheet3d" delayMs={80}>
            <div className="tech-panel tech-brackets overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/18">
            <div className="flex items-center justify-between border-b border-slate-900/10 bg-[#e9eff7] px-5 py-2.5 text-xs font-semibold text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0e1626] dark:text-[#edf4ff]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                <span>Curriculum Vitae</span>
              </span>
              <span className="text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                BSIT · HCDC
              </span>
            </div>

            <dl className="grid grid-cols-1 gap-px bg-slate-900/10 sm:grid-cols-2 dark:bg-cyan-400/12">
              {primaryDossier.map((row) => (
                <div key={row.label} className="bg-white px-5 py-3.5 dark:bg-[#0b111d]">
                  <dt className="text-[11px] font-semibold tracking-wide text-cyan-700 uppercase dark:text-cyan-400/90">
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

            <div className="border-t border-slate-900/10 dark:border-cyan-400/15">
              <button
                type="button"
                onClick={() => setShowCvDetails((prev) => !prev)}
                aria-expanded={showCvDetails}
                className="group flex w-full items-center justify-between bg-[#e9eff7]/70 px-5 py-3 text-xs font-semibold text-[#0a101f] transition-colors hover:text-cyan-700 dark:bg-[#0e1626]/80 dark:text-[#c9d6ea] dark:hover:text-cyan-300"
              >
                <span>
                  {showCvDetails ? "Hide Personal Information" : "View Personal Information"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showCvDetails ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                />
              </button>

              {showCvDetails && (
                <dl className="animate-fade-up grid grid-cols-1 gap-px border-t border-slate-900/10 bg-slate-900/10 sm:grid-cols-3 dark:border-cyan-400/15 dark:bg-cyan-400/12">
                  {personal.cvDetails.map((row) => (
                    <div key={row.label} className="bg-white px-5 py-3 dark:bg-[#0b111d]">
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
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
