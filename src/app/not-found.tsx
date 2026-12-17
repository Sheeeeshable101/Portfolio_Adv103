import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 py-20 sm:px-8 lg:px-12">
      <div className="tech-panel tech-brackets w-full max-w-md rounded-xl border border-slate-900/10 p-7 text-center dark:border-cyan-400/20">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
          <Compass className="h-3.5 w-3.5" />
          <span>Page Not Found</span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#0a101f] dark:text-[#edf4ff]">
          Everything lives on one page
        </h1>
        <p className="mt-2 text-sm text-[#4b5870] dark:text-[#8496b2]">
          Return to the main portfolio to scroll through all sections.
        </p>

        <Link
          href="/"
          className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-cyan-500 sm:text-sm dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </section>
  );
}
