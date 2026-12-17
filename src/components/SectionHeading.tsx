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
    <div className="relative mb-6 border-b border-slate-900/10 pb-4 dark:border-cyan-400/14">
      <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-cyan-600/20 bg-cyan-500/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-cyan-700 uppercase dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
        <span>[{index}]</span>
        <span className="opacity-45">{"//"}</span>
        <span>{label}</span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.025em] text-[#0a101f] sm:text-3xl dark:text-[#edf4ff]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1.5 text-sm leading-relaxed text-[#4b5870] dark:text-[#8496b2]">
              {description}
            </p>
          ) : null}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>

      {/* Minimal color-wipe accent rule drawn cleanly on reveal */}
      <span
        aria-hidden="true"
        className="heading-wipe-bar pointer-events-none absolute -bottom-px left-0 h-[2px] w-24 rounded-full bg-cyan-600 dark:bg-cyan-400"
      />
    </div>
  );
}
