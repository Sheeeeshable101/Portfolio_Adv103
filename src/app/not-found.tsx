import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 py-20 sm:px-8 lg:px-12">
      <div className="tech-panel tech-brackets w-full max-w-md rounded-xl border border-slate-900/10 p-7 text-center dark:border-cyan-400/20">
        <div className="mx-auto inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
          <Terminal className="h-3.5 w-3.5" />
          <span>404 · Route Not Found</span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#0a101f] dark:text-[#edf4ff]">
          Everything lives on one page
        </h1>
        <p className="mt-2 text-sm text-[#4b5870] dark:text-[#8496b2]">
          Return to the main portfolio to scroll through all sections.
        </p>

        <Link
          href="/"
          className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 font-mono text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>return_home()</span>
        </Link>
      </div>
    </section>
  );
}
