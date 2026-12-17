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
    <footer className="no-print border-t border-purple-950/10 bg-white/80 py-8 backdrop-blur-md dark:border-white/10 dark:bg-[#0e091b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link
            href="/"
            className="link-slide font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.14em] text-[#120d21] uppercase dark:text-white"
          >
            {personal.brandMark} {"//"} {personal.edition}
          </Link>
          <p className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
            © {new Date().getFullYear()} {personal.fullName}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#5a5270] dark:text-[#a89ec0]">
          {[...NAV_ROUTES, { href: "/contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-slide hover:text-[#120d21] dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-950/12 bg-[#f7f5fc] text-[#120d21] hover:border-purple-500 hover:bg-purple-600 hover:text-white dark:border-white/12 dark:bg-[#171128] dark:text-white dark:hover:border-purple-400 dark:hover:bg-purple-600"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
