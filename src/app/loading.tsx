export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen flex-col items-center justify-center bg-[#f3f6fb] px-6 dark:bg-[#05080f]"
    >
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] text-[#4b5870] uppercase dark:text-[#8496b2]">
          <span>SYS://TOONG</span>
          <span>INIT</span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-cyan-400/15">
          <div className="animate-loader-sweep h-full w-2/5 rounded-full bg-cyan-600 dark:bg-cyan-400" />
        </div>
      </div>
    </div>
  );
}
