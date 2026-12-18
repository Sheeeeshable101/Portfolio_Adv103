"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";
import { usePortfolio } from "./PortfolioContext";

export function HeroBanner() {
  const {
    personal,
    experience,
    techStack,
    tourJournals,
    tourLunchStop,
    tourCertificates,
    tourDocuments,
  } = portfolioData;
  const { navigateToSection } = usePortfolio();

  const totalPhotos =
    tourJournals.reduce((sum, entry) => sum + entry.photos.length, 0) +
    (tourLunchStop ? 1 : 0);

  const summaryCards = [
    {
      label: "Company Visits",
      value: String(tourJournals.length).padStart(2, "0"),
      detail: "Jairosoft · PLDT",
      href: "#visits",
      navLabel: "Company Visits",
    },
    {
      label: "Tour Photos",
      value: String(totalPhotos).padStart(2, "0"),
      detail: "On-site archive",
      href: "#jairosoft",
      navLabel: "Tour Photos",
    },
    {
      label: "Certificate",
      value: String(tourCertificates.length).padStart(2, "0"),
      detail: "Tour completion",
      href: "#certificate",
      navLabel: "Certificate",
    },
    {
      label: "Documents",
      value: String(tourDocuments.length).padStart(2, "0"),
      detail: "Journal · Permit",
      href: "#documents",
      navLabel: "Documents",
    },
  ];

  return (
    <section className="bg-tech-grid relative flex min-h-[calc(100svh-3.5rem)] flex-col overflow-hidden border-b border-slate-900/12 bg-[#e8f0f8]/90 px-5 py-7 sm:px-8 sm:py-9 lg:min-h-screen lg:px-10 lg:py-10 xl:px-12 dark:border-cyan-400/14 dark:bg-[#05080f]/92">
      <HeroWebGLCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[14%] h-[300px] w-[380px] rounded-full bg-cyan-600/14 blur-[120px] dark:bg-cyan-500/15"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between gap-8">
        {/* Top Academic Identity Bar */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 text-xs text-[#3b4a62] dark:text-[#8496b2]">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-700/25 bg-white/90 px-3 py-1 font-medium text-[#0a101f] shadow-xs backdrop-blur-sm dark:border-cyan-400/25 dark:bg-[#0b111d]/90 dark:text-[#edf4ff]">
            <Sparkles className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" />
            <span>BSIT Portfolio · Davao City</span>
          </span>
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide uppercase">
            <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>HCDC · BSIT · ADV103</span>
          </span>
        </div>

        {/* Centered Fullscreen Hero Content */}
        <div className="my-auto py-4">
          {/* Balanced Two-Column Tech Hero */}
          <div className="animate-fade-up grid grid-cols-1 items-center gap-8 xl:grid-cols-12 xl:gap-10">
            <div className="xl:col-span-6">
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#0a101f] sm:text-4xl xl:text-[44px] dark:text-[#edf4ff]">
                {personal.fullName}
              </h1>

              <p className="mt-2.5 text-sm font-semibold text-cyan-700 sm:text-base dark:text-cyan-400">
                {personal.role}
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#3b4a62] sm:text-[15px] dark:text-[#8496b2]">
                Bachelor of Science in Information Technology student at Holy Cross of Davao College. Scroll down to view my curriculum vitae, tech stack, experience, and Davao Educational Tour archive.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#visits"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigateToSection("visits", "Company Visits");
                  }}
                  className="btn-tactile btn-pixel-sweep group inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4.5 py-2.5 text-xs font-semibold text-white hover:bg-cyan-500 sm:text-sm dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
                >
                  <span>View Tour Archive</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href="#about"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigateToSection("about", "Profile & CV");
                  }}
                  className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-cyan-900/18 bg-white/95 px-4.5 py-2.5 text-xs font-semibold text-[#0a101f] shadow-xs hover:border-cyan-600 hover:text-cyan-700 sm:text-sm dark:border-cyan-400/20 dark:bg-[#0b111d] dark:text-[#edf4ff] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <span>Profile &amp; CV</span>
                </a>
              </div>
            </div>

            {/* Right: Clean Human-Readable Profile Highlights Card (Zero Raw Code) */}
            <div className="animate-box-3d xl:col-span-6" style={{ animationDelay: "90ms" }}>
              <div className="tech-panel tech-brackets overflow-hidden rounded-xl border border-cyan-900/15 shadow-lg dark:border-cyan-400/22 dark:shadow-[0_18px_46px_-24px_rgba(6,182,212,0.28)]">
                <div className="flex items-center justify-between border-b border-cyan-900/12 bg-[#dce8f5]/90 px-5 py-2.5 text-xs font-semibold dark:border-cyan-400/15 dark:bg-[#0e1626]">
                  <span className="inline-flex items-center gap-2 text-[#0a101f] dark:text-[#edf4ff]">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" />
                    <span>Portfolio Highlights</span>
                  </span>
                  <span className="text-[11px] font-medium text-cyan-800 dark:text-cyan-400">
                    Class of {personal.edition}
                  </span>
                </div>

                <div className="divide-y divide-slate-900/8 px-5 py-1 text-xs sm:text-[13px] dark:divide-cyan-400/10">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-[#4b5870] dark:text-[#8496b2]">Student</span>
                    <span className="text-right font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                      {personal.fullName}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-[#4b5870] dark:text-[#8496b2]">Institution</span>
                    <span className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                      Holy Cross of Davao College
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-[#4b5870] dark:text-[#8496b2]">Experience</span>
                    <span className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                      {experience.map((e) => e.role).join(" · ")}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <span className="text-[#4b5870] dark:text-[#8496b2]">Tech Stack</span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {techStack.map((item) => (
                        <span
                          key={item.name}
                          className="rounded-md border border-cyan-700/20 bg-cyan-600/10 px-2 py-0.5 text-[11px] font-medium text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <span className="text-[#4b5870] dark:text-[#8496b2]">Tour Visits</span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {tourJournals.map((visit) => (
                        <span
                          key={visit.id}
                          className="rounded-md border border-slate-900/12 bg-[#edf4fb] px-2 py-0.5 text-[11px] font-medium text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#c9d6ea]"
                        >
                          {visit.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Cell Portfolio Quick Overview Bar */}
          <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {summaryCards.map((card, idx) => (
              <a
                key={card.label}
                href={card.href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigateToSection(card.href.replace("#", ""), card.navLabel);
                }}
                style={{ animationDelay: `${130 + idx * 55}ms` }}
                className="animate-box-3d card-lift tech-panel group rounded-xl border border-cyan-900/15 px-4 py-3.5 hover:border-cyan-600/60 dark:border-cyan-400/15 dark:hover:border-cyan-400/60"
              >
                <div className="flex items-center justify-between text-[11px] font-medium text-[#3b4a62] dark:text-[#8496b2]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-600/80 transition-colors group-hover:bg-cyan-500 dark:bg-cyan-500/70 dark:group-hover:bg-cyan-400" />
                    {card.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-600 group-hover:opacity-100 dark:group-hover:text-cyan-400" />
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#0a101f] transition-colors group-hover:text-cyan-700 dark:text-[#edf4ff] dark:group-hover:text-cyan-300">
                  {card.value}
                </div>
                <div className="mt-0.5 text-xs text-[#4b5870] dark:text-[#8496b2]">
                  {card.detail}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex justify-center pt-1">
          <a
            href="#about"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-800/18 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#3b4a62] backdrop-blur-sm transition-colors hover:border-cyan-600 hover:text-cyan-700 dark:border-cyan-400/20 dark:bg-[#0b111d]/75 dark:text-[#8496b2] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
