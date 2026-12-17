import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface PageLink {
  href: string;
  label: string;
  caption?: string;
}

interface PageNavProps {
  prev?: PageLink;
  next?: PageLink;
}

export function PageNav({ prev, next }: PageNavProps) {
  return (
    <nav
      aria-label="Page pagination"
      className="mt-14 flex flex-col gap-3 border-t border-purple-950/10 pt-8 sm:flex-row sm:items-center sm:justify-between dark:border-white/10"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="btn-nudge surface-card group inline-flex items-center gap-3 rounded-xl border border-purple-950/10 px-4 py-3 hover:border-purple-500/60 dark:border-white/10 dark:hover:border-purple-400/60"
        >
          <ArrowLeft className="h-4 w-4 text-[#5a5270] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-purple-600 dark:text-[#a89ec0] dark:group-hover:text-purple-400" />
          <div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
              {prev.caption || "Previous"}
            </div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#120d21] dark:text-white">
              {prev.label}
            </div>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          href={next.href}
          className="btn-nudge surface-card group inline-flex items-center justify-between gap-3 rounded-xl border border-purple-950/10 px-4 py-3 text-right hover:border-purple-500/60 sm:justify-end dark:border-white/10 dark:hover:border-purple-400/60"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
              {next.caption || "Next"}
            </div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#120d21] dark:text-white">
              {next.label}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#5a5270] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-purple-600 dark:text-[#a89ec0] dark:group-hover:text-purple-400" />
        </Link>
      )}
    </nav>
  );
}
