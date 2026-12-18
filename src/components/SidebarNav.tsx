"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  Clock,
  Compass,
  Copy,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface SidebarNavProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onNavigateSection: (sectionId: string, label?: string) => void;
  onNotify: (message: string) => void;
}

export const WORKSPACE_SECTIONS = [
  { id: "top", index: "00", label: "Overview" },
  { id: "about", index: "01", label: "Profile & CV" },
  { id: "skills", index: "02", label: "Tech Stack" },
  { id: "background", index: "03", label: "Experience & Edu" },
  { id: "visits", index: "04", label: "Tour Visits" },
  { id: "certificate", index: "05", label: "Certificate" },
  { id: "documents", index: "06", label: "Documents" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

export function SidebarNav({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onNavigateSection,
  onNotify,
}: SidebarNavProps) {
  const { personal, tourJournals, tourLunchStop } = portfolioData;
  const [activeId, setActiveId] = useState<string>("top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localTime, setLocalTime] = useState("--:--:--");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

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
      tourLunchStop.id,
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
  }, [tourJournals, tourLunchStop.id]);

  const handleCopyEmail = async () => {
    const copied = await copyToClipboard(personal.email);
    if (!copied) {
      onNotify("Copy unavailable");
      return;
    }
    setCopiedEmail(true);
    onNotify(`Copied ${personal.email}`);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    label: string,
    closeMobile = false
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (closeMobile) setMobileOpen(false);
    onNavigateSection(sectionId, label);
  };

  const isVisitActive =
    activeId === "visits" ||
    activeId === tourLunchStop.id ||
    tourJournals.some((j) => j.id === activeId);

  return (
    <>
      {/* Mobile / Tablet Top Tech Bar (< lg) */}
      <header className="no-print sticky top-0 z-40 border-b border-cyan-900/15 bg-[#e8f0f8]/92 backdrop-blur-xl lg:hidden dark:border-cyan-400/15 dark:bg-[#05080f]/92">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Link
            href="/#top"
            onClick={(e) => handleNavClick(e, "top", "Overview", true)}
            className="flex items-center"
          >
            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-[#0a101f] dark:text-[#edf4ff]">
              Alfonz Toong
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
            className="border-t border-slate-900/10 bg-[#e8f0f8] px-4 py-3.5 dark:border-cyan-400/15 dark:bg-[#05080f]"
          >
            <div className="space-y-0.5">
              {WORKSPACE_SECTIONS.map((sec) => {
                const active =
                  sec.id === "visits" ? isVisitActive : activeId === sec.id;
                return (
                  <Link
                    key={sec.id}
                    href={`/#${sec.id}`}
                    onClick={(e) => handleNavClick(e, sec.id, sec.label, true)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300"
                        : "text-[#4b5870] hover:bg-slate-900/[0.04] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:bg-white/[0.04] dark:hover:text-[#edf4ff]"
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-60">{sec.index}</span>
                    <span>{sec.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Desktop Sticky Left IDE Sidebar (>= lg) */}
      <aside
        aria-label="Portfolio navigation sidebar"
        className="no-print hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-cyan-900/15 lg:bg-[#e8f0f8]/86 lg:px-4 lg:py-5 lg:backdrop-blur-xl xl:w-72 xl:px-5 dark:lg:border-cyan-400/14 dark:lg:bg-[#070b14]/86"
      >
        <div className="min-h-0 flex-1 overflow-y-auto pr-0.5">
          {/* Identity Block */}
          <Link
            href="/#top"
            onClick={(e) => handleNavClick(e, "top", "Overview")}
            className="group block px-1"
          >
            <div className="min-w-0">
              <div className="truncate font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-[#0a101f] transition-colors group-hover:text-cyan-700 dark:text-[#edf4ff] dark:group-hover:text-cyan-300">
                {personal.fullName}
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                BSIT · Aspiring Developer
              </div>
            </div>
          </Link>

          {/* Local Location & Time Bar */}
          <div className="mt-4 rounded-lg border border-slate-900/10 bg-white px-3 py-2 text-[11px] dark:border-cyan-400/15 dark:bg-[#0b111d]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0a101f] dark:text-[#edf4ff]">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Davao City
              </span>
              <span className="inline-flex items-center gap-1 text-[#4b5870] dark:text-[#8496b2]">
                <Clock className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                <span className="tabular-nums text-[#0a101f] dark:text-[#edf4ff]">
                  {localTime}
                </span>
              </span>
            </div>
          </div>

          {/* Section Navigation */}
          <nav aria-label="Portfolio sections" className="mt-5">
            <div className="mb-1.5 flex items-center px-2 text-[11px] font-semibold tracking-[0.1em] text-[#4b5870] uppercase dark:text-[#8496b2]">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Navigation</span>
              </span>
            </div>

            <ul className="space-y-0.5">
              {WORKSPACE_SECTIONS.map((sec) => {
                const active =
                  sec.id === "visits" ? isVisitActive : activeId === sec.id;

                return (
                  <li key={sec.id}>
                    <Link
                      href={`/#${sec.id}`}
                      onClick={(e) => handleNavClick(e, sec.id, sec.label)}
                      className={`group flex items-center rounded-lg border-l-2 px-2.5 py-1.5 text-[13px] font-medium transition-all ${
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
                    </Link>

                    {sec.id === "visits" && tourJournals.length > 0 && (
                      <ul className="mt-0.5 ml-3.5 space-y-0.5 border-l border-cyan-500/20 pl-2.5">
                        {tourJournals.map((visit, visitIdx) => {
                          const subActive = activeId === visit.id;
                          const lunchActive = activeId === tourLunchStop.id;
                          return (
                            <li key={visit.id}>
                              <Link
                                href={`/#${visit.id}`}
                                onClick={(e) => handleNavClick(e, visit.id, visit.title)}
                                className={`block rounded-md px-2 py-1 text-xs transition-colors ${
                                  subActive
                                    ? "font-semibold text-cyan-700 dark:text-cyan-300"
                                    : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
                                }`}
                              >
                                {visit.title}
                              </Link>
                              {visitIdx === 0 && (
                                <Link
                                  href={`/#${tourLunchStop.id}`}
                                  onClick={(e) =>
                                    handleNavClick(e, tourLunchStop.id, tourLunchStop.title)
                                  }
                                  className={`mt-0.5 block rounded-md px-2 py-1 text-xs transition-colors ${
                                    lunchActive
                                      ? "font-semibold text-cyan-700 dark:text-cyan-300"
                                      : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
                                  }`}
                                >
                                  Buffet 101 (Lunch)
                                </Link>
                              )}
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

        {/* Bottom Quick Controls */}
        <div className="mt-4 border-t border-slate-900/10 pt-3.5 dark:border-cyan-400/14">
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 text-[11px] font-medium text-[#0a101f] hover:border-cyan-500/60 dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#edf4ff] dark:hover:border-cyan-400/60"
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
              title="Quick Search (Ctrl + K)"
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 text-[11px] font-medium text-[#4b5870] hover:border-cyan-500/60 hover:text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2] dark:hover:border-cyan-400/60 dark:hover:text-[#edf4ff]"
            >
              <Search className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
              <span>Search</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              title={`Copy ${personal.email}`}
              className="btn-nudge inline-flex items-center justify-center gap-1 rounded-lg border border-slate-900/10 bg-white py-1.5 text-[11px] font-medium text-[#4b5870] hover:border-cyan-500/60 hover:text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0b111d] dark:text-[#8496b2] dark:hover:border-cyan-400/60 dark:hover:text-[#edf4ff]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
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
