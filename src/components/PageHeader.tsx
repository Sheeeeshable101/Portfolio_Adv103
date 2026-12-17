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
    <div className="mb-10 border-b border-purple-950/10 pb-6 dark:border-white/10">
      <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
        <Link href="/" className="link-slide hover:text-[#120d21] dark:hover:text-white">
          Home
        </Link>
        <ChevronRight className="h-3 w-3 opacity-60" />
        <span className="text-purple-600 dark:text-purple-400">
          {index} · {crumb}
        </span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#120d21] sm:text-4xl dark:text-white">
            {title}
          </h1>
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-[#5a5270] sm:text-[15px] dark:text-[#a89ec0]">
              {description}
            </p>
          ) : null}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </div>
  );
}
