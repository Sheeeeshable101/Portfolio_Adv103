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
    const duration = 740;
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
      className={`no-print bg-tech-grid fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f3f6fb] px-6 transition-opacity duration-500 ease-out dark:bg-[#05080f] ${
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
        className="tech-panel tech-brackets relative z-10 w-full max-w-xs rounded-xl border border-cyan-600/25 p-5 shadow-lg dark:border-cyan-400/25"
      >
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="inline-flex items-center gap-2 font-semibold text-[#0a101f] dark:text-[#edf4ff]">
            <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
            SYS://TOONG
          </span>
          <span className="tabular-nums text-cyan-700 dark:text-cyan-400">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        <div className="mt-3.5 h-[2px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-cyan-400/15">
          <div
            className="h-full rounded-full bg-cyan-600 shadow-[0_0_10px_rgba(34,211,238,0.75)] transition-[width] duration-75 ease-out dark:bg-cyan-400"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-wider text-[#4b5870] uppercase dark:text-[#8496b2]">
          <span>{progress < 96 ? "> mounting modules..." : "> workspace ready"}</span>
          <span>{portfolioData.personal.edition}</span>
        </div>
      </div>
    </div>
  );
}
