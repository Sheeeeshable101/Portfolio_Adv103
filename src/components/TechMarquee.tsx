const MARQUEE_ITEMS = [
  "HTML5",
  "CSS3",
  "JAVASCRIPT",
  "C++",
  "GITHUB",
  "JAIROSOFT INC.",
  "PLDT VITRO INC.",
  "HCDC BSIT",
  "ADV103 PORTFOLIO",
  "DAVAO CITY",
];

export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="no-print marquee-wrap relative overflow-hidden border-b border-slate-900/10 bg-white/60 py-3.5 backdrop-blur-sm dark:border-white/10 dark:bg-[#0a0f1c]/70"
    >
      {/* Left & Right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f4f6fb] to-transparent dark:from-[#06080f]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f4f6fb] to-transparent dark:from-[#06080f]" />

      <div className="animate-marquee flex items-center gap-8">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 font-mono text-[11px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400"
          >
            <span className="transition-colors hover:text-sky-600 dark:hover:text-sky-400">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 opacity-75" />
          </div>
        ))}
      </div>
    </div>
  );
}
