export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen flex-col items-center justify-center bg-[#f6f8fa] px-6 dark:bg-[#090b0f]"
    >
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] text-[#57606a] uppercase dark:text-[#8b949e]">
          <span>~/toong</span>
          <span>LOADING</span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
          <div className="animate-loader-sweep h-full w-2/5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        </div>
      </div>
    </div>
  );
}
