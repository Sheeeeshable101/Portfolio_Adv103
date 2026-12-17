interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  aside,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 border-b border-slate-900/10 pb-6 lg:flex-row lg:items-end dark:border-white/10">
      <div className="max-w-2xl">
        <div className="mb-2.5 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-sky-600 uppercase dark:text-sky-400">
          <span>{index}</span>
          <span className="h-px w-5 bg-slate-400/50" />
          <span className="text-slate-500 dark:text-slate-400">{label}</span>
        </div>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl lg:text-4xl dark:text-white">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {description}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
