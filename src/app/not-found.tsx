import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 py-20 sm:px-8 lg:px-12">
      <div className="tech-panel w-full max-w-md rounded-xl border border-slate-900/10 p-7 text-center dark:border-white/[0.08]">
        <div className="mx-auto inline-flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
          <Terminal className="h-3.5 w-3.5" />
          <span>404 · Route Not Found</span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#0d1117] dark:text-[#f0f6fc]">
          Everything lives on one page now
        </h1>
        <p className="mt-2 text-sm text-[#57606a] dark:text-[#8b949e]">
          Return to the main portfolio to scroll through all sections.
        </p>

        <Link
          href="/"
          className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-[#090b0f] dark:hover:bg-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Go to Portfolio</span>
        </Link>
      </div>
    </section>
  );
}
