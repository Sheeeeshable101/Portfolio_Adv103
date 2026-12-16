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
    <div className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-900/10 pb-8 lg:flex-row lg:items-end dark:border-white/10">
      <div className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-sky-600 uppercase dark:text-sky-400">
          <span>{index}</span>
          <span className="h-px w-7 bg-gradient-to-r from-sky-500 to-indigo-500" />
          <span className="text-slate-500 dark:text-slate-400">{label}</span>
        </div>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08] dark:text-white">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
