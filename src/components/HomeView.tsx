"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  FileText,
  Mail,
  MapPin,
  Printer,
  Server,
  User,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { Tilt3DCard } from "./Tilt3DCard";

const DIRECTORY_CARDS = [
  {
    index: "01",
    href: "/about",
    title: "About & CV",
    detail: "Profile, 3D tech stack, experience & education",
    icon: User,
  },
  {
    index: "02",
    href: "/jairosoft",
    title: "Jairosoft Inc.",
    detail: "Visit 01 · 3 photos, key learnings & reflection",
    icon: Building2,
  },
  {
    index: "03",
    href: "/pldt",
    title: "PLDT VITRO Inc.",
    detail: "Visit 02 · 3 photos, key learnings & reflection",
    icon: Server,
  },
  {
    index: "04",
    href: "/certificate",
    title: "Certificate",
    detail: "Official Davao Educational Tour certificate",
    icon: Award,
  },
  {
    index: "05",
    href: "/documents",
    title: "Documents",
    detail: "Learning journal, evaluation survey & exam permit",
    icon: FileText,
  },
  {
    index: "06",
    href: "/contact",
    title: "Contact",
    detail: "Direct email, mobile number & message form",
    icon: Mail,
  },
] as const;

export function HomeView() {
  const { personal } = portfolioData;
  const { openPrintCv } = usePortfolio();

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Row */}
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

        {/* Masthead */}
        <div className="animate-fade-up mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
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
              <Link
                href="/about"
                className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>About &amp; CV</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={openPrintCv}
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white px-4 py-2.5 font-mono text-xs font-medium text-slate-800 hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#11141b] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Printer className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>Print CV</span>
              </button>

              <Link
                href="/contact"
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white px-4 py-2.5 font-mono text-xs font-medium text-slate-700 hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Organized 6-Page Portfolio Directory (Zero Repeated Photos) */}
        <div
          className="animate-fade-up mt-14 border-t border-slate-900/10 pt-10 dark:border-white/10"
          style={{ animationDelay: "80ms" }}
        >
          <div className="mb-5 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
            <span>Pages</span>
            <span>06 Sections</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTORY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Tilt3DCard
                  key={card.href}
                  maxTilt={3.5}
                  liftPx={4}
                  className="surface-card rounded-2xl border border-slate-900/10 hover:border-sky-600/50 dark:border-white/10 dark:hover:border-sky-400/50"
                >
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between gap-5 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/10 bg-[#f8f9fb] text-sky-600 transition-colors group-hover:border-sky-600/30 group-hover:bg-sky-600 group-hover:text-white dark:border-white/10 dark:bg-[#0a0c10] dark:text-sky-400 dark:group-hover:border-sky-400/30 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {card.index}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                          {card.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {card.detail}
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/12 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white dark:border-white/14 dark:text-slate-400 dark:group-hover:border-sky-400 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
