"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("portfolio-intro-seen") === "1") {
        const instant = window.requestAnimationFrame(() => setHidden(true));
        return () => window.cancelAnimationFrame(instant);
      }
    } catch {
      // Ignore storage access issues
    }

    const markSeen = () => {
      try {
        sessionStorage.setItem("portfolio-intro-seen", "1");
      } catch {
        // Ignore storage access issues
      }
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const quickTimer = window.setTimeout(() => {
        setProgress(100);
        setExiting(true);
        markSeen();
        window.setTimeout(() => setHidden(true), 160);
      }, 140);
      return () => window.clearTimeout(quickTimer);
    }

    const startTime = performance.now();
    const duration = 720;
    let rafId = 0;
    let exitTimer = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          markSeen();
          window.setTimeout(() => setHidden(true), 400);
        }, 90);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{ perspective: "1200px" }}
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f6f8fa] px-6 transition-opacity duration-500 ease-out dark:bg-[#090b0f] ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        style={{
          transform: exiting
            ? "translate3d(0, -16px, 28px) rotateX(5deg)"
            : "translate3d(0, 0, 0) rotateX(0deg)",
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="tech-panel relative z-10 w-full max-w-xs rounded-xl border border-slate-900/10 p-5 shadow-sm dark:border-white/10"
      >
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="inline-flex items-center gap-2 font-semibold text-[#0d1117] dark:text-[#f0f6fc]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            ~/toong
          </span>
          <span className="tabular-nums text-emerald-600 dark:text-emerald-400">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        <div className="mt-3.5 h-[2px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-600 transition-[width] duration-75 ease-out dark:bg-emerald-400"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]">
          <span>{progress < 96 ? "booting workspace" : "ready"}</span>
          <span>{portfolioData.personal.edition}</span>
        </div>
      </div>
    </div>
  );
}
