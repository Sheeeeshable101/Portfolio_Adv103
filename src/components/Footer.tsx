"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="no-print border-t border-slate-900/10 px-5 py-6 sm:px-8 lg:px-10 xl:px-12 dark:border-cyan-400/14">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-[#4b5870] dark:text-[#8496b2]">
          <span className="text-cyan-700 dark:text-cyan-400">$</span> © {new Date().getFullYear()} {personal.fullName} · {personal.shortLocation}
        </p>

        <div className="flex items-center gap-4 font-mono text-xs text-[#4b5870] dark:text-[#8496b2]">
          <Link href="/#about" className="link-slide hover:text-[#0a101f] dark:hover:text-[#edf4ff]">
            CV
          </Link>
          <Link href="/#visits" className="link-slide hover:text-[#0a101f] dark:hover:text-[#edf4ff]">
            Visits
          </Link>
          <Link
            href="/#certificate"
            className="link-slide hover:text-[#0a101f] dark:hover:text-[#edf4ff]"
          >
            Certificate
          </Link>
          <Link
            href="/#documents"
            className="link-slide hover:text-[#0a101f] dark:hover:text-[#edf4ff]"
          >
            Documents
          </Link>
          <Link
            href="/#top"
            aria-label="Back to top"
            className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#4b5870] hover:border-cyan-500 hover:text-cyan-600 dark:border-cyan-400/20 dark:bg-[#0b111d] dark:text-[#8496b2] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
