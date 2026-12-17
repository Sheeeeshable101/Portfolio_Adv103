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
    const duration = 760;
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
          window.setTimeout(() => setHidden(true), 420);
        }, 100);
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
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f7f5fc] px-6 transition-opacity duration-500 ease-out dark:bg-[#0b0714] ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        style={{
          transform: exiting
            ? "translate3d(0, -18px, 32px) rotateX(6deg)"
            : "translate3d(0, 0, 0) rotateX(0deg)",
          transition: "transform 440ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="surface-card relative z-10 w-full max-w-xs rounded-2xl border border-purple-950/10 p-6 shadow-sm dark:border-white/10"
      >
        <div className="flex items-baseline justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-purple-600 dark:bg-purple-500" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-[0.14em] text-[#120d21] uppercase dark:text-white">
              {portfolioData.personal.brandMark}
            </span>
          </div>
          <span className="font-mono text-base font-semibold tabular-nums text-[#120d21] dark:text-white">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-purple-950/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-purple-600 transition-[width] duration-75 ease-out dark:bg-purple-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
          <span>{progress < 96 ? "LOADING" : "READY"}</span>
          <span>{portfolioData.personal.fullName.split(" ")[0]}</span>
        </div>
      </div>
    </div>
  );
}
