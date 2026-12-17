"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Cpu,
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
  { id: "top", index: "00", label: "Overview", ext: "sys" },
  { id: "about", index: "01", label: "Profile & CV", ext: "json" },
  { id: "skills", index: "02", label: "Tech Stack", ext: "3d" },
  { id: "background", index: "03", label: "Experience & Edu", ext: "log" },
  { id: "visits", index: "04", label: "Tour Visits", ext: "dir" },
  { id: "certificate", index: "05", label: "Certificate", ext: "cert" },
  { id: "documents", index: "06", label: "Documents", ext: "docs" },
  { id: "contact", index: "07", label: "Contact", ext: "sh" },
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
  const [localTime, setLocalTime] = useState("--:--:--");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: personal.timezone || "Asia/Manila",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setLocalTime("--:--:--");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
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
      { rootMargin: "-15% 0px -68% 0px", threshold: 0.02 }
    );

    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollTop = () => {
      if (window.scrollY < 120) setActiveId("top");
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
      {/* Mobile / Tablet Top Tech Bar (< lg) */}
      <header className="no-print sticky top-0 z-40 border-b border-cyan-900/12 bg-[#f3f6fb]/92 backdrop-blur-xl lg:hidden dark:border-cyan-400/15 dark:bg-[#05080f]/92">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Link href="/#top" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400">
              AT
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#0a101f] dark:text-[#edf4ff]">
              TOONG.DEV
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Quick search"
              className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#4b5870] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2]"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#edf4ff]"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5 text-amber-300" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-cyan-700" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#edf4ff]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile section navigation"
            className="border-t border-slate-900/10 bg-[#f3f6fb] px-4 py-3.5 dark:border-cyan-400/15 dark:bg-[#05080f]"
          >
            <div className="space-y-0.5">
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
                        ? "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300"
                        : "text-[#4b5870] hover:bg-slate-900/[0.04] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:bg-white/[0.04] dark:hover:text-[#edf4ff]"
                    }`}
                  >
                    <span>{sec.label}</span>
                    <span className="font-mono text-[10px] opacity-75">.{sec.ext}</span>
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
              className="btn-tactile mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-[#05080f]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Export CV (PDF)</span>
            </button>
          </nav>
        )}
      </header>

      {/* Desktop Sticky Left IDE Sidebar (>= lg) */}
      <aside
        aria-label="Portfolio navigation sidebar"
        className="no-print hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-slate-900/10 lg:bg-[#f3f6fb] lg:px-4 lg:py-5 xl:w-72 xl:px-5 dark:lg:border-cyan-400/14 dark:lg:bg-[#070b14]"
      >
        <div className="min-h-0 flex-1 overflow-y-auto pr-0.5">
          {/* Compact IDE Window Header */}
          <div className="mb-4 flex items-center justify-between rounded-lg border border-slate-900/10 bg-white px-3 py-1.5 font-mono text-[10px] text-[#4b5870] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-semibold tracking-wider text-cyan-700 dark:text-cyan-400">
              TOONG.DEV
            </span>
          </div>

          {/* Identity Block */}
          <Link href="/#top" className="group block">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 transition-colors group-hover:bg-cyan-500 group-hover:text-[#05080f] dark:text-cyan-300">
                AT
              </span>
              <div className="min-w-0">
                <div className="truncate font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-[#0a101f] dark:text-[#edf4ff]">
                  {personal.fullName}
                </div>
                <div className="truncate font-mono text-[10px] text-cyan-700 dark:text-cyan-400">
                  BSIT {"//"} Developer
                </div>
              </div>
            </div>
          </Link>

          {/* Compact Telemetry Bar */}
          <div className="mt-3.5 rounded-lg border border-slate-900/10 bg-white px-3 py-2 font-mono text-[10px] dark:border-cyan-400/15 dark:bg-[#0b111d]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
                ONLINE
              </span>
              <span className="inline-flex items-center gap-1 text-[#4b5870] dark:text-[#8496b2]">
                <Cpu className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                <span className="tabular-nums text-[#0a101f] dark:text-[#edf4ff]">
                  {localTime}
                </span>
              </span>
            </div>
          </div>

          {/* Explorer File-Tree */}
          <nav aria-label="Module explorer" className="mt-5">
            <div className="mb-1.5 flex items-center justify-between px-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4b5870] uppercase dark:text-[#8496b2]">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                <span>Explorer</span>
              </span>
              <span className="opacity-60">1-PAGE</span>
            </div>

            <ul className="space-y-0.5">
              {WORKSPACE_SECTIONS.map((sec) => {
                const active =
                  sec.id === "visits" ? isVisitActive : activeId === sec.id;

                return (
                  <li key={sec.id}>
                    <Link
                      href={`/#${sec.id}`}
                      className={`group flex items-center justify-between rounded-lg border-l-2 px-2.5 py-1.5 text-[13px] font-medium transition-all ${
                        active
                          ? "border-cyan-500 bg-cyan-500/12 text-[#0a101f] dark:border-cyan-400 dark:bg-cyan-400/10 dark:text-[#edf4ff]"
                          : "border-transparent text-[#4b5870] hover:bg-slate-900/[0.04] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:bg-white/[0.04] dark:hover:text-[#edf4ff]"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className={`font-mono text-[10px] ${
                            active
                              ? "text-cyan-700 dark:text-cyan-400"
                              : "text-[#4b5870]/55 dark:text-[#8496b2]/55"
                          }`}
                        >
                          {sec.index}
                        </span>
                        <span className="truncate">{sec.label}</span>
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          active
                            ? "text-cyan-700 dark:text-cyan-300"
                            : "text-[#4b5870]/45 group-hover:text-[#4b5870] dark:text-[#8496b2]/45 dark:group-hover:text-[#8496b2]"
                        }`}
                      >
                        .{sec.ext}
                      </span>
                    </Link>

                    {sec.id === "visits" && tourJournals.length > 0 && (
                      <ul className="mt-0.5 ml-3.5 space-y-0.5 border-l border-cyan-500/20 pl-2.5">
                        {tourJournals.map((visit) => {
                          const subActive = activeId === visit.id;
                          return (
                            <li key={visit.id}>
                              <Link
                                href={`/#${visit.id}`}
                                className={`block rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
                                  subActive
                                    ? "font-semibold text-cyan-700 dark:text-cyan-300"
                                    : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
                                }`}
                              >
                                ↳ {visit.title}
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

        {/* Bottom Command Dock */}
        <div className="mt-4 space-y-2 border-t border-slate-900/10 pt-3.5 dark:border-cyan-400/14">
          <button
            type="button"
            onClick={onOpenPrintCv}
            className="btn-tactile inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>export_cv --pdf</span>
          </button>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 font-mono text-[10px] text-[#0a101f] hover:border-cyan-500/60 dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#edf4ff] dark:hover:border-cyan-400/60"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-3 w-3 text-amber-300" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3 text-cyan-700" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Command Palette (Ctrl + K)"
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 font-mono text-[10px] text-[#4b5870] hover:border-cyan-500/60 hover:text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2] dark:hover:border-cyan-400/60 dark:hover:text-[#edf4ff]"
            >
              <Search className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy ${personal.email}`}
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 font-mono text-[10px] text-[#4b5870] hover:border-cyan-500/60 hover:text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2] dark:hover:border-cyan-400/60 dark:hover:text-[#edf4ff]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span>Done</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                  <span>Mail</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
