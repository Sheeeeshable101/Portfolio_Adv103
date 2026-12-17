export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen flex-col items-center justify-center bg-[#f8f9fb] px-6 dark:bg-[#0a0c10]"
    >
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
          <span>TOONG {"//"} 2026</span>
          <span>LOADING</span>
        </div>
        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
          <div className="animate-loader-sweep h-full w-2/5 rounded-full bg-sky-600 dark:bg-sky-400" />
        </div>
      </div>
    </div>
  );
}
