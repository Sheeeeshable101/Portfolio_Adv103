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
      aria-label="Page navigation"
      className="mt-16 flex items-center justify-between gap-4 border-t border-purple-950/10 pt-8 dark:border-white/10"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group inline-flex items-center gap-2.5 text-left transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-[#5a5270] transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-purple-600 dark:text-[#a89ec0] dark:group-hover:text-purple-400" />
          <div>
            <div className="text-[11px] font-medium text-[#5a5270] dark:text-[#a89ec0]">
              {prev.caption || "Previous"}
            </div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#120d21] transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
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
          className="group inline-flex items-center gap-2.5 text-right transition-colors"
        >
          <div>
            <div className="text-[11px] font-medium text-[#5a5270] dark:text-[#a89ec0]">
              {next.caption || "Next"}
            </div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#120d21] transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
              {next.label}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#5a5270] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-purple-600 dark:text-[#a89ec0] dark:group-hover:text-purple-400" />
        </Link>
      )}
    </nav>
  );
}
