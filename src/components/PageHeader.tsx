import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  crumb: string;
  index: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

export function PageHeader({
  crumb,
  index,
  title,
  description,
  aside,
}: PageHeaderProps) {
  return (
    <div className="mb-10 border-b border-slate-900/10 pb-6 dark:border-white/10">
      <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase dark:text-slate-400">
        <Link href="/" className="link-slide hover:text-slate-950 dark:hover:text-white">
          Home
        </Link>
        <ChevronRight className="h-3 w-3 text-slate-400" />
        <span className="text-sky-600 dark:text-sky-400">
          {index} · {crumb}
        </span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {title}
          </h1>
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
              {description}
            </p>
          ) : null}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </div>
  );
}
