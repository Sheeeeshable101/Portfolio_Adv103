"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { NAV_ROUTES } from "./Navbar";

export function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="no-print border-t border-slate-900/10 bg-white py-8 dark:border-white/10 dark:bg-[#0d1016]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/"
            className="link-slide font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.14em] text-slate-950 uppercase dark:text-white"
          >
            {personal.brandMark} {"//"} {personal.edition}
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {personal.fullName}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          {NAV_ROUTES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-slide hover:text-slate-950 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-[#f8f9fb] text-slate-700 hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-white/12 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:bg-sky-400 dark:hover:text-slate-950"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
