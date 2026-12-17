"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="no-print border-t border-slate-900/10 px-5 py-7 sm:px-8 lg:px-12 dark:border-white/[0.08]">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
          © {new Date().getFullYear()} {personal.fullName} · {personal.shortLocation}
        </p>

        <div className="flex items-center gap-4 font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
          <Link href="/#about" className="link-slide hover:text-[#0d1117] dark:hover:text-[#f0f6fc]">
            CV
          </Link>
          <Link href="/#visits" className="link-slide hover:text-[#0d1117] dark:hover:text-[#f0f6fc]">
            Visits
          </Link>
          <Link
            href="/#certificate"
            className="link-slide hover:text-[#0d1117] dark:hover:text-[#f0f6fc]"
          >
            Certificate
          </Link>
          <Link
            href="/#documents"
            className="link-slide hover:text-[#0d1117] dark:hover:text-[#f0f6fc]"
          >
            Documents
          </Link>
          <Link
            href="/#top"
            aria-label="Back to top"
            className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-[#57606a] hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10 dark:bg-[#0f131a] dark:text-[#8b949e] dark:hover:border-emerald-400 dark:hover:text-emerald-400"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
