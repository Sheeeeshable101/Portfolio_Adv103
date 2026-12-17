"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";
import { usePortfolio } from "./PortfolioContext";

export function HeroBanner() {
  const { personal, experience, techStack, tourJournals, tourCertificates, tourDocuments } =
    portfolioData;
  const { notify, navigateToSection } = usePortfolio();
  const [copiedCode, setCopiedCode] = useState(false);

  const totalPhotos = tourJournals.reduce((sum, entry) => sum + entry.photos.length, 0);

  const profileSnippet = `export const developer = {
  name: "${personal.fullName}",
  degree: "BSIT @ HCDC",
  roles: [${experience.map((e) => `"${e.role}"`).join(", ")}],
  stack: [${techStack.map((t) => `"${t.name}"`).join(", ")}],
  tour: [${tourJournals.map((j) => `"${j.title}"`).join(", ")}],
};`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText(profileSnippet);
      setCopiedCode(true);
      notify("Copied profile.config.ts");
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      notify("Copy unavailable");
    }
  };

  const telemetryCards = [
    {
      code: "VISITS",
      value: String(tourJournals.length).padStart(2, "0"),
      detail: "Jairosoft · PLDT",
      href: "#visits",
    },
    {
      code: "FIELD_IMGS",
      value: String(totalPhotos).padStart(2, "0"),
      detail: "On-site archive",
      href: "#jairosoft",
    },
    {
      code: "CREDENTIAL",
      value: String(tourCertificates.length).padStart(2, "0"),
      detail: "Tour certificate",
      href: "#certificate",
    },
    {
      code: "DOCUMENTS",
      value: String(tourDocuments.length).padStart(2, "0"),
      detail: "Journal · Permit",
      href: "#documents",
    },
  ];

  return (
    <section className="bg-tech-grid relative overflow-hidden border-b border-slate-900/10 px-5 py-9 sm:px-8 sm:py-11 lg:px-10 xl:px-12 dark:border-cyan-400/14">
      <HeroWebGLCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[14%] h-[280px] w-[340px] rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top System Command Bar */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#4b5870] dark:text-[#8496b2]">
          <span className="inline-flex items-center gap-2 rounded-md border border-cyan-600/25 bg-white px-2.5 py-1 text-[#0a101f] dark:border-cyan-400/25 dark:bg-[#0b111d] dark:text-[#edf4ff]">
            <Terminal className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>SYS://PORTFOLIO/TOONG</span>
          </span>
          <span className="inline-flex items-center gap-2 text-[10px] tracking-wider uppercase">
            <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>HCDC · BSIT · ADV103</span>
          </span>
        </div>

        {/* Balanced Two-Column Tech Hero */}
        <div className="animate-fade-up mt-7 grid grid-cols-1 items-center gap-8 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-6">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#0a101f] sm:text-4xl xl:text-[42px] dark:text-[#edf4ff]">
              {personal.fullName}
            </h1>

            <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-700 sm:text-sm dark:text-cyan-400">
              <span className="opacity-70">&gt;</span>
              <span>{personal.role}</span>
              <span
                aria-hidden="true"
                className="animate-caret inline-block h-4 w-2 bg-cyan-600 dark:bg-cyan-400"
              />
            </p>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4b5870] dark:text-[#8496b2]">
              Bachelor of Science in Information Technology student at Holy Cross of Davao College. Scroll down to view my curriculum vitae, 3D tech stack, experience, and Davao Educational Tour archive.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#visits"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigateToSection("visits", "Tour Visits");
                }}
                className="btn-tactile btn-pixel-sweep group inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
              >
                <span>inspect_tour()</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#about"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigateToSection("about", "Profile & CV");
                }}
                className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-slate-900/12 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#0a101f] hover:border-cyan-500 hover:text-cyan-700 dark:border-cyan-400/20 dark:bg-[#0b111d] dark:text-[#edf4ff] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <span>profile.cv</span>
              </a>
            </div>
          </div>

          {/* Right: Clean No-Overflow Syntax-Highlighted IDE Window */}
          <div className="animate-box-3d xl:col-span-6" style={{ animationDelay: "90ms" }}>
            <div className="tech-panel tech-brackets overflow-hidden rounded-xl border border-slate-900/12 shadow-lg dark:border-cyan-400/22 dark:shadow-[0_18px_46px_-24px_rgba(6,182,212,0.28)]">
              <div className="flex items-center justify-between border-b border-slate-900/10 bg-[#e9eff7] px-4 py-2 font-mono text-[11px] dark:border-cyan-400/15 dark:bg-[#0e1626]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  <span className="ml-1 text-[#0a101f] dark:text-[#c9d6ea]">
                    profile.config.ts
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy profile config"
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] text-[#4b5870] transition-colors hover:bg-slate-900/5 hover:text-cyan-700 dark:text-[#8496b2] dark:hover:bg-white/5 dark:hover:text-cyan-300"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="overflow-x-auto bg-[#090f1a] px-4 py-3.5 font-mono text-[11.5px] leading-6 text-[#c9d6ea]">
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">01</span>
                  <span className="text-cyan-400">export const</span>{" "}
                  <span className="text-sky-200">developer</span>{" "}
                  <span className="text-slate-400">= &#123;</span>
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">02</span>
                  <span className="pl-3 text-slate-400">name:</span>{" "}
                  <span className="text-emerald-300">&quot;{personal.fullName}&quot;</span>,
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">03</span>
                  <span className="pl-3 text-slate-400">degree:</span>{" "}
                  <span className="text-emerald-300">&quot;BSIT @ HCDC&quot;</span>,
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">04</span>
                  <span className="pl-3 text-slate-400">roles:</span>{" "}
                  <span className="text-amber-200">
                    [{experience.map((e) => `"${e.role}"`).join(", ")}]
                  </span>
                  ,
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">05</span>
                  <span className="pl-3 text-slate-400">stack:</span>{" "}
                  <span className="text-cyan-300">
                    [&quot;HTML&quot;, &quot;CSS&quot;, &quot;JS&quot;, &quot;C++&quot;, &quot;GitHub&quot;]
                  </span>
                  ,
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">06</span>
                  <span className="pl-3 text-slate-400">tour:</span>{" "}
                  <span className="text-emerald-300">
                    [&quot;Jairosoft Inc.&quot;, &quot;PLDT VITRO&quot;]
                  </span>
                  ,
                </div>
                <div className="whitespace-nowrap">
                  <span className="mr-3.5 select-none text-slate-600">07</span>
                  <span className="text-slate-400">&#125;;</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Cell Tech Telemetry HUD Bar */}
        <div
          className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4"
        >
          {telemetryCards.map((card, idx) => (
            <a
              key={card.code}
              href={card.href}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigateToSection(card.href.replace("#", ""), card.detail);
              }}
              style={{ animationDelay: `${130 + idx * 55}ms` }}
              className="animate-box-3d card-lift tech-panel group rounded-xl border border-slate-900/10 px-4 py-3.5 hover:border-cyan-500/60 dark:border-cyan-400/15 dark:hover:border-cyan-400/60"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#4b5870] uppercase dark:text-[#8496b2]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500/70 transition-colors group-hover:bg-cyan-400" />
                  {card.code}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400 group-hover:opacity-100" />
              </div>
              <div className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#0a101f] transition-colors group-hover:text-cyan-700 dark:text-[#edf4ff] dark:group-hover:text-cyan-300">
                {card.value}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#4b5870] dark:text-[#8496b2]">
                {card.detail}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
