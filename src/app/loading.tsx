export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen flex-col items-center justify-center bg-[#e8f0f8] px-6 dark:bg-[#05080f]"
    >
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between text-xs font-medium text-[#3b4a62] dark:text-[#8496b2]">
          <span>Alfonz Toong</span>
          <span>Loading...</span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-cyan-400/15">
          <div className="animate-loader-sweep h-full w-2/5 rounded-full bg-cyan-600 dark:bg-cyan-400" />
        </div>
      </div>
    </div>
  );
}
