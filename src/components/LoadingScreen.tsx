"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

const STATUS_STAGES = [
  "INITIALIZING PORTFOLIO",
  "LOADING EDUCATIONAL TOUR ARCHIVE",
  "PREPARING JAIROSOFT & PLDT MEDIA",
  "READY",
];

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const quickTimer = window.setTimeout(() => {
        setProgress(100);
        setExiting(true);
        window.setTimeout(() => setHidden(true), 200);
      }, 180);
      return () => window.clearTimeout(quickTimer);
    }

    const startTime = performance.now();
    const duration = 950;
    let rafId = 0;
    let exitTimer = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve for crisp telemetry count-up
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.round(eased * 100);
      setProgress(nextVal);

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(() => setHidden(true), 520);
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (hidden) return null;

  const stageIndex =
    progress < 30 ? 0 : progress < 68 ? 1 : progress < 96 ? 2 : 3;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{ perspective: "1200px" }}
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f4f6fb] px-6 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#06080f] ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="bg-swiss-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />

      <div
        style={{
          transform: exiting
            ? "translate3d(0, -24px, 40px) rotateX(8deg) scale(1.03)"
            : "translate3d(0, 0, 0) rotateX(0deg) scale(1)",
          transition: "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative z-10 w-full max-w-sm rounded-2xl border border-zinc-900/10 bg-white/85 p-6 shadow-xl shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#101217]/85 dark:shadow-black/50"
      >
        {/* Brand Monogram */}
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[0.14em] text-zinc-950 uppercase dark:text-zinc-50">
              {portfolioData.personal.brandMark}
            </span>
            <span className="font-mono text-xs text-sky-600 dark:text-sky-400">
              {"// "}
              {portfolioData.personal.edition}
            </span>
          </div>
          <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        {/* Precision Progress Bar */}
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-zinc-900/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-600 via-sky-500 to-emerald-500 transition-[width] duration-75 ease-out dark:from-sky-400 dark:via-cyan-400 dark:to-emerald-400"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Telemetry */}
        <div className="mt-3.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span>{STATUS_STAGES[stageIndex]}</span>
          </span>
          <span>{portfolioData.personal.fullName.split(" ")[0]}</span>
        </div>
      </div>
    </div>
  );
}
