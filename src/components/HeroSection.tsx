"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Building2,
  FolderCheck,
  MapPin,
  Printer,
  Server,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

interface HeroSectionProps {
  onOpenPrintCv: () => void;
}

export function HeroSection({ onOpenPrintCv }: HeroSectionProps) {
  const { personal, tourJournals, tourDocuments } = portfolioData;

  const jairosoft = tourJournals.find((j) => j.id === "jairosoft");
  const pldt = tourJournals.find((j) => j.id === "pldt");

  const quickLinks = [
    {
      index: "01",
      href: "#jairosoft",
      title: jairosoft?.title ?? "Jairosoft Inc.",
      meta: `${jairosoft?.photos.length ?? 3} Photos · Reflection`,
      icon: Building2,
    },
    {
      index: "02",
      href: "#pldt",
      title: pldt?.title ?? "PLDT VITRO Inc.",
      meta: `${pldt?.photos.length ?? 3} Photos · Reflection`,
      icon: Server,
    },
    {
      index: "03",
      href: "#certificates",
      title: "Certificate & Docs",
      meta: `1 Certificate · ${tourDocuments.length} Proof Docs`,
      icon: FolderCheck,
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900/10 pt-28 pb-16 sm:pt-36 sm:pb-24 dark:border-white/10"
    >
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Bar */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-5 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white px-3.5 py-1 text-slate-800 dark:border-white/12 dark:bg-[#11141b] dark:text-slate-200">
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span>{personal.role}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            {personal.shortLocation}
          </span>
        </div>

        {/* Display Masthead */}
        <div className="animate-fade-up mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-sky-600 uppercase dark:text-sky-400">
              <span className="h-px w-6 bg-sky-600 dark:bg-sky-400" />
              <span>HCDC · BSIT · ADV103</span>
            </div>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.04] dark:text-white">
              {personal.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
              {personal.subheadline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#jairosoft"
                className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Explore Tour</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#certificates"
                className="btn-nudge group inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white px-4 py-2.5 font-mono text-xs font-medium text-slate-800 hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#11141b] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Award className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>Certificate</span>
              </a>

              <a
                href="#documents"
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white px-4 py-2.5 font-mono text-xs font-medium text-slate-700 hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <span>Documents</span>
              </a>

              <button
                type="button"
                onClick={onOpenPrintCv}
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-2.5 font-mono text-xs font-medium text-slate-600 hover:border-slate-900/12 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:border-white/15 dark:hover:bg-[#11141b] dark:hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>CV PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Quick-Jump Cards (No Repeated Images) */}
        <div
          className="animate-fade-up mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
          style={{ animationDelay: "90ms" }}
        >
          {quickLinks.map((card) => {
            const Icon = card.icon;
            return (
              <Tilt3DCard
                key={card.href}
                maxTilt={4.5}
                liftPx={5}
                className="surface-card rounded-2xl border border-slate-900/10 hover:border-sky-600/50 dark:border-white/10 dark:hover:border-sky-400/50"
              >
                <a
                  href={card.href}
                  className="group flex h-full items-center justify-between gap-4 p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-[#f8f9fb] text-sky-600 transition-colors group-hover:border-sky-600/30 group-hover:bg-sky-600 group-hover:text-white dark:border-white/10 dark:bg-[#0a0c10] dark:text-sky-400 dark:group-hover:border-sky-400/30 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                        {card.index}
                      </div>
                      <h2 className="mt-0.5 font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-tight text-slate-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                        {card.title}
                      </h2>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {card.meta}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/12 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white dark:border-white/14 dark:text-slate-400 dark:group-hover:border-sky-400 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
