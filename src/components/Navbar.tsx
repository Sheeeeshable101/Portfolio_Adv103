"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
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
    <header className="no-print fixed inset-x-0 top-0 z-40 border-b border-purple-950/10 bg-[#f7f5fc]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0714]/90">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Clean Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 text-white transition-transform duration-200 group-hover:scale-105">
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold">
              T
            </span>
          </span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.14em] text-[#120d21] uppercase dark:text-white">
            {portfolioData.personal.brandMark}
          </span>
        </Link>

        {/* Center Navigation Links */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_ROUTES.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "page" : undefined}
                className={`link-slide py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-[#120d21] dark:text-white"
                    : "text-[#5a5270] hover:text-[#120d21] dark:text-[#a89ec0] dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right Utility Controls & Primary Contact CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search pages (Ctrl+K)"
            title="Quick Jump (Ctrl + K)"
            className="btn-nudge hidden h-9 w-9 items-center justify-center rounded-lg border border-purple-950/10 bg-white text-[#5a5270] hover:border-purple-500/50 hover:text-[#120d21] sm:inline-flex dark:border-white/10 dark:bg-[#140e24] dark:text-[#a89ec0] dark:hover:border-purple-400/50 dark:hover:text-white"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="btn-nudge group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-purple-950/10 bg-white text-[#120d21] hover:border-purple-500/50 dark:border-white/10 dark:bg-[#140e24] dark:text-white dark:hover:border-purple-400/50"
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
            className="btn-tactile hidden rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold tracking-wide text-white hover:bg-purple-500 sm:inline-flex"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-lg border border-purple-950/10 bg-white text-[#120d21] lg:hidden dark:border-white/10 dark:bg-[#140e24] dark:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-purple-950/10 bg-[#f7f5fc] px-4 pt-2 pb-5 lg:hidden dark:border-white/10 dark:bg-[#0b0714]">
          <div className="mx-auto max-w-6xl divide-y divide-purple-950/8 dark:divide-white/8">
            {[...NAV_ROUTES, { href: "/contact", label: "Contact" }].map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-[#120d21] hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
