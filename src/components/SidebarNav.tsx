"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Menu,
  Moon,
  Printer,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface SidebarNavProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenPrintCv: () => void;
  onNotify: (message: string) => void;
}

export const WORKSPACE_SECTIONS = [
  { id: "top", index: "00", label: "Overview" },
  { id: "about", index: "01", label: "Profile & CV" },
  { id: "skills", index: "02", label: "Tech Stack" },
  { id: "background", index: "03", label: "Experience & Education" },
  { id: "visits", index: "04", label: "Tour Visits" },
  { id: "certificate", index: "05", label: "Certificate" },
  { id: "documents", index: "06", label: "Documents" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

export function SidebarNav({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenPrintCv,
  onNotify,
}: SidebarNavProps) {
  const { personal, tourJournals } = portfolioData;
  const [activeId, setActiveId] = useState<string>("top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localTime, setLocalTime] = useState("--:--");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: personal.timezone || "Asia/Manila",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setLocalTime("--:--");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, [personal.timezone]);

  useEffect(() => {
    const observedIds = [
      ...WORKSPACE_SECTIONS.map((s) => s.id),
      ...tourJournals.map((j) => j.id),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0.02 }
    );

    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollTop = () => {
      if (window.scrollY < 140) setActiveId("top");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, [tourJournals]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(personal.email);
      setCopiedEmail(true);
      onNotify(`Copied ${personal.email}`);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      onNotify("Copy unavailable");
    }
  };

  const isVisitActive =
    activeId === "visits" || tourJournals.some((j) => j.id === activeId);

  return (
    <>
      {/* Mobile / Tablet Sticky Header (< lg) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-900/10 bg-[#f6f8fa]/92 backdrop-blur-xl lg:hidden dark:border-white/[0.08] dark:bg-[#090b0f]/92">
        <div className="flex h-15 items-center justify-between px-4 sm:px-6">
          <Link href="/#top" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
              AT
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#0d1117] dark:text-[#f0f6fc]">
              ~/toong
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Quick search"
              className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#57606a] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#8b949e]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0d1117] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#f0f6fc]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-emerald-600" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0d1117] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#f0f6fc]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile section navigation"
            className="border-t border-slate-900/10 bg-[#f6f8fa] px-4 py-4 dark:border-white/[0.08] dark:bg-[#090b0f]"
          >
            <div className="space-y-1">
              {WORKSPACE_SECTIONS.map((sec) => {
                const active =
                  sec.id === "visits" ? isVisitActive : activeId === sec.id;
                return (
                  <Link
                    key={sec.id}
                    href={`/#${sec.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                        : "text-[#57606a] hover:bg-slate-900/[0.04] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:bg-white/[0.04] dark:hover:text-[#f0f6fc]"
                    }`}
                  >
                    <span>{sec.label}</span>
                    <span className="font-mono text-[11px] opacity-70">{sec.index}</span>
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPrintCv();
              }}
              className="btn-tactile mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-[#090b0f]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save CV (PDF)</span>
            </button>
          </nav>
        )}
      </header>

      {/* Desktop Sticky Left Engineering Sidebar (>= lg) */}
      <aside
        aria-label="Portfolio navigation sidebar"
        className="no-print hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-slate-900/10 lg:bg-[#f6f8fa] lg:px-6 lg:py-8 xl:w-80 dark:lg:border-white/[0.08] dark:lg:bg-[#090b0f]"
      >
        {/* Top Identity Block */}
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <Link href="/#top" className="group block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 font-mono text-sm font-bold text-emerald-700 transition-colors group-hover:border-emerald-500 group-hover:bg-emerald-600 group-hover:text-white dark:text-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-[#090b0f]">
                AT
              </span>
              <div className="min-w-0">
                <div className="truncate font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-tight text-[#0d1117] dark:text-[#f0f6fc]">
                  {personal.fullName}
                </div>
                <div className="truncate font-mono text-[11px] text-[#57606a] dark:text-[#8b949e]">
                  BSIT · Aspiring Developer
                </div>
              </div>
            </div>
          </Link>

          {/* Telemetry Status Pill */}
          <div className="mt-5 flex items-center justify-between rounded-lg border border-slate-900/10 bg-white px-3 py-2 font-mono text-[11px] text-[#57606a] dark:border-white/[0.08] dark:bg-[#0f131a] dark:text-[#8b949e]">
            <span className="inline-flex items-center gap-2 truncate">
              <span className="animate-pulse-soft h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate">Davao City</span>
            </span>
            <span className="shrink-0 tabular-nums text-[#0d1117] dark:text-[#f0f6fc]">
              {localTime} {personal.timezoneLabel}
            </span>
          </div>

          {/* Scroll-Spy Section Index */}
          <nav aria-label="Section index" className="mt-7">
            <div className="mb-2.5 flex items-center gap-1.5 px-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#57606a] uppercase dark:text-[#8b949e]">
              <Terminal className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              <span>Workspace Index</span>
            </div>

            <ul className="space-y-0.5">
              {WORKSPACE_SECTIONS.map((sec) => {
                const active =
                  sec.id === "visits" ? isVisitActive : activeId === sec.id;

                return (
                  <li key={sec.id}>
                    <Link
                      href={`/#${sec.id}`}
                      className={`group flex items-center justify-between rounded-lg border-l-2 px-3 py-2 text-[13px] font-medium transition-all ${
                        active
                          ? "border-emerald-600 bg-emerald-500/10 text-[#0d1117] dark:border-emerald-400 dark:bg-emerald-500/12 dark:text-[#f0f6fc]"
                          : "border-transparent text-[#57606a] hover:bg-slate-900/[0.04] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:bg-white/[0.04] dark:hover:text-[#f0f6fc]"
                      }`}
                    >
                      <span>{sec.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-[#57606a]/60 group-hover:text-[#57606a] dark:text-[#8b949e]/60 dark:group-hover:text-[#8b949e]"
                        }`}
                      >
                        {sec.index}
                      </span>
                    </Link>

                    {/* Dynamic Scalable Sub-Tree for Company Visits */}
                    {sec.id === "visits" && tourJournals.length > 0 && (
                      <ul className="mt-0.5 ml-4 space-y-0.5 border-l border-slate-900/10 pl-3 dark:border-white/[0.08]">
                        {tourJournals.map((visit) => {
                          const subActive = activeId === visit.id;
                          return (
                            <li key={visit.id}>
                              <Link
                                href={`/#${visit.id}`}
                                className={`block rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                                  subActive
                                    ? "font-semibold text-emerald-700 dark:text-emerald-400"
                                    : "text-[#57606a] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:text-[#f0f6fc]"
                                }`}
                              >
                                {visit.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Utility Dock */}
        <div className="mt-6 space-y-2.5 border-t border-slate-900/10 pt-5 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={onOpenPrintCv}
            className="btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-[#090b0f] dark:hover:bg-emerald-400"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / Save CV (PDF)</span>
          </button>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-nudge inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-900/10 bg-white py-2 font-mono text-[11px] text-[#0d1117] hover:border-emerald-500/60 dark:border-white/10 dark:bg-[#0f131a] dark:text-[#f0f6fc] dark:hover:border-emerald-400/60"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Quick Jump (Ctrl + K)"
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-2 font-mono text-[11px] text-[#57606a] hover:border-emerald-500/60 hover:text-[#0d1117] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#8b949e] dark:hover:border-emerald-400/60 dark:hover:text-[#f0f6fc]"
            >
              <Search className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy ${personal.email}`}
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-2 font-mono text-[11px] text-[#57606a] hover:border-emerald-500/60 hover:text-[#0d1117] dark:border-white/10 dark:bg-[#0f131a] dark:text-[#8b949e] dark:hover:border-emerald-400/60 dark:hover:text-[#f0f6fc]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Done</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
