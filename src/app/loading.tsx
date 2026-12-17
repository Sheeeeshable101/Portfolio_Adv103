export default function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen flex-col items-center justify-center bg-[#f7f5fc] px-6 dark:bg-[#0b0714]"
    >
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] text-slate-500 uppercase dark:text-[#a89ec0]">
          <span>TOONG {"//"} 2026</span>
          <span>LOADING</span>
        </div>
        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-purple-950/10 dark:bg-white/10">
          <div className="animate-loader-sweep h-full w-2/5 rounded-full bg-purple-600 dark:bg-purple-500" />
        </div>
      </div>
    </div>
  );
}
