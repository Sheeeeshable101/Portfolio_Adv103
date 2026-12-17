"use client";

import { ArrowDownRight, ArrowUpRight, Printer, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function HeroBanner() {
  const { personal, tourJournals, tourCertificates, tourDocuments } = portfolioData;
  const { openPrintCv } = usePortfolio();

  const totalPhotos = tourJournals.reduce((sum, entry) => sum + entry.photos.length, 0);

  const telemetryCards = [
    {
      code: "VISITS",
      value: String(tourJournals.length).padStart(2, "0"),
      detail: "Jairosoft · PLDT",
      href: "#visits",
    },
    {
      code: "PHOTOS",
      value: String(totalPhotos).padStart(2, "0"),
      detail: "On-site archive",
      href: "#jairosoft",
    },
    {
      code: "CERT",
      value: String(tourCertificates.length).padStart(2, "0"),
      detail: "Verified credential",
      href: "#certificate",
    },
    {
      code: "DOCS",
      value: String(tourDocuments.length).padStart(2, "0"),
      detail: "Journal · Permit",
      href: "#documents",
    },
  ];

  return (
    <section className="bg-tech-grid relative border-b border-slate-900/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 dark:border-white/[0.08]">
      <div className="mx-auto max-w-4xl">
        {/* Terminal Breadcrumb */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
          <span className="inline-flex items-center gap-2 rounded-md border border-slate-900/10 bg-white px-2.5 py-1 text-[#0d1117] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#f0f6fc]">
            <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>~/portfolio/toong</span>
          </span>
          <span className="text-[11px]">HCDC · BSIT · ADV103</span>
        </div>

        {/* Main Display Title */}
        <div className="animate-fade-up mt-7" style={{ animationDelay: "50ms" }}>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-[#0d1117] sm:text-5xl dark:text-[#f0f6fc]">
            {personal.fullName}
          </h1>
          <p className="mt-2 font-mono text-sm font-medium text-emerald-700 dark:text-emerald-400">
            {personal.role}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57606a] sm:text-[15px] dark:text-[#8b949e]">
            Bachelor of Science in Information Technology student at Holy Cross of Davao College. Scroll through this workspace to inspect my curriculum vitae, technical stack, work experience, and Davao Educational Tour documentation.
          </p>
        </div>

        {/* Action Row */}
        <div
          className="animate-fade-up mt-7 flex flex-wrap items-center gap-2.5"
          style={{ animationDelay: "90ms" }}
        >
          <a
            href="#visits"
            className="btn-tactile group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-[#090b0f] dark:hover:bg-emerald-400"
          >
            <span>Explore Tour Visits</span>
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#about"
            className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-slate-900/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#0d1117] hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/12 dark:bg-[#0f131a] dark:text-[#f0f6fc] dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
          >
            <span>Profile &amp; CV</span>
          </a>

          <a
            href="#contact"
            className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-slate-900/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#0d1117] hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/12 dark:bg-[#0f131a] dark:text-[#f0f6fc] dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
          >
            <span>Contact</span>
          </a>

          <button
            type="button"
            onClick={openPrintCv}
            className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2.5 font-mono text-xs text-[#57606a] hover:text-[#0d1117] lg:hidden dark:text-[#8b949e] dark:hover:text-[#f0f6fc]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>CV PDF</span>
          </button>
        </div>

        {/* 4-Cell Engineering Telemetry Strip (Zero Photos) */}
        <div
          className="animate-fade-up mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          style={{ animationDelay: "130ms" }}
        >
          {telemetryCards.map((card) => (
            <a
              key={card.code}
              href={card.href}
              className="card-lift tech-panel group rounded-xl border border-slate-900/10 p-4 hover:border-emerald-500/50 dark:border-white/[0.08] dark:hover:border-emerald-400/50"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#57606a] uppercase dark:text-[#8b949e]">
                <span>{card.code}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500 group-hover:opacity-100" />
              </div>
              <div className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#0d1117] transition-colors group-hover:text-emerald-700 dark:text-[#f0f6fc] dark:group-hover:text-emerald-400">
                {card.value}
              </div>
              <div className="mt-0.5 text-xs text-[#57606a] dark:text-[#8b949e]">
                {card.detail}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
