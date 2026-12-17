"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export const NAV_ROUTES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/jairosoft", label: "Jairosoft" },
  { href: "/pldt", label: "PLDT" },
  { href: "/certificate", label: "Certificate" },
  { href: "/documents", label: "Documents" },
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
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 px-4 pt-3.5 sm:px-6 lg:px-8">
      {/* Floating Rounded Bar Matching Reference */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-15 max-w-6xl items-center justify-between rounded-2xl border border-purple-950/10 bg-white/92 px-4 shadow-sm backdrop-blur-xl sm:px-5 dark:border-white/10 dark:bg-[#171128]/90 dark:shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)]"
      >
        {/* Left Brand Mark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white shadow-[0_0_16px_rgba(147,51,234,0.45)] transition-transform duration-200 group-hover:scale-105">
            <span className="h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
          </span>
          <div className="leading-none">
            <span className="block font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.12em] text-[#120d21] uppercase dark:text-white">
              {portfolioData.personal.brandMark}
            </span>
            <span className="block font-mono text-[9px] tracking-[0.16em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <div className="hidden items-center gap-6 lg:flex">
          {NAV_ROUTES.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "page" : undefined}
                className={`link-slide py-1 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#120d21] dark:text-white"
                    : "text-[#5a5270] hover:text-[#120d21] dark:text-[#b4aacb] dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right Controls + Signature Solid Purple CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation"
            title="Quick Index (Ctrl + K)"
            className="btn-nudge hidden h-9 items-center gap-1.5 rounded-xl border border-purple-950/10 bg-[#f7f5fc] px-2.5 font-mono text-[11px] text-[#5a5270] hover:border-purple-500/50 hover:text-[#120d21] sm:inline-flex dark:border-white/10 dark:bg-white/[0.04] dark:text-[#b4aacb] dark:hover:border-purple-400/50 dark:hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            <kbd className="text-[10px] opacity-80">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="btn-nudge group inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-950/10 bg-[#f7f5fc] text-[#120d21] hover:border-purple-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:border-purple-400/50"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-purple-600 transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="btn-tactile hidden rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold tracking-wide text-white hover:bg-purple-500 sm:inline-flex"
          >
            Contact Me
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-950/10 bg-[#f7f5fc] text-[#120d21] lg:hidden dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-purple-950/10 bg-white/96 p-4 shadow-xl backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-[#140e24]/96">
          <div className="flex flex-col divide-y divide-purple-950/8 dark:divide-white/8">
            {[...NAV_ROUTES, { href: "/contact", label: "Contact" }].map((item, idx) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-[#120d21] hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandPalette();
            }}
            className="btn-nudge mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-950/12 bg-[#f7f5fc] py-2.5 font-mono text-xs text-[#120d21] dark:border-white/12 dark:bg-white/[0.04] dark:text-white"
          >
            <Command className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            <span>Open Quick Index</span>
          </button>
        </div>
      )}
    </header>
  );
}
