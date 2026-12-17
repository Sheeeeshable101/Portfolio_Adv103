"use client";

import { useEffect, useState } from "react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "jairosoft", label: "Jairosoft" },
  { id: "pldt", label: "PLDT" },
  { id: "certificates", label: "Certificate" },
  { id: "documents", label: "Documents" },
  { id: "contact", label: "Contact" },
] as const;

interface NavbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-slate-900/10 bg-[#f8f9fb]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#0a0c10]/92"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="link-slide group items-baseline gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span className="font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-[0.14em] text-slate-950 uppercase transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
            {portfolioData.personal.brandMark}
          </span>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            {"// "}
            {portfolioData.personal.edition}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 rounded-full border border-slate-900/10 bg-white px-6 py-2 md:flex dark:border-white/10 dark:bg-[#11141b]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={isActive ? "true" : "false"}
                className={`link-slide py-0.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-slate-950 dark:text-white"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation"
            className="btn-nudge hidden items-center gap-2 rounded-full border border-slate-900/12 bg-white px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:border-sky-600/50 hover:text-slate-950 sm:inline-flex dark:border-white/12 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white"
          >
            <Command className="h-3 w-3 text-sky-600 dark:text-sky-400" />
            <span>Index</span>
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500 dark:bg-white/10 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="btn-nudge group inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/12 bg-white px-3 font-mono text-[11px] font-medium text-slate-700 hover:border-sky-600/50 hover:text-slate-950 dark:border-white/14 dark:bg-[#11141b] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-sky-600 transition-transform duration-300 group-hover:-rotate-12" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-white text-slate-800 md:hidden dark:border-white/14 dark:bg-[#11141b] dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-900/10 bg-[#f8f9fb] px-4 pt-2 pb-5 md:hidden dark:border-white/10 dark:bg-[#0a0c10]">
          <div className="flex flex-col divide-y divide-slate-900/8 dark:divide-white/8">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-sm font-medium text-slate-800 transition-colors hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <span className="link-slide">{item.label}</span>
                <span className="font-mono text-[11px] text-slate-400">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandPalette();
            }}
            className="btn-nudge mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-900/15 bg-white py-2.5 font-mono text-xs text-slate-700 dark:border-white/15 dark:bg-[#11141b] dark:text-slate-200"
          >
            <Command className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>Open Quick Index</span>
          </button>
        </div>
      )}
    </header>
  );
}
