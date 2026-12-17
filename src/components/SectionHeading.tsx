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
    <div className="mb-10 border-b border-purple-950/10 pb-6 dark:border-white/10">
      <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-purple-600 uppercase dark:text-purple-400">
        <span>{index}</span>
        <span className="opacity-40">/</span>
        <span>{label}</span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.025em] text-[#120d21] sm:text-3xl dark:text-white">
            {title}
          </h2>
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
