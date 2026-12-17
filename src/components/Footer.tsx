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
    <footer className="no-print border-t border-purple-950/10 bg-[#f7f5fc] py-8 dark:border-white/10 dark:bg-[#0b0714]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
          © {new Date().getFullYear()} {personal.fullName} · {personal.shortLocation}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#5a5270] dark:text-[#a89ec0]">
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
          className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-950/12 bg-white text-[#5a5270] hover:border-purple-500 hover:text-purple-600 dark:border-white/12 dark:bg-[#140e24] dark:text-[#a89ec0] dark:hover:border-purple-400 dark:hover:text-purple-400"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
