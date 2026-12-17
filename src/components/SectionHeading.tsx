interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  aside,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 border-b border-slate-900/10 pb-5 dark:border-white/[0.08]">
      <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span>{index}</span>
        <span className="opacity-40">{"//"}</span>
        <span>{label}</span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.025em] text-[#0d1117] sm:text-3xl dark:text-[#f0f6fc]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1.5 text-sm leading-relaxed text-[#57606a] dark:text-[#8b949e]">
              {description}
            </p>
          ) : null}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </div>
  );
}
