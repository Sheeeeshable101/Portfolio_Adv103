"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setPercent(0);
        return;
      }
      setPercent(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-sky-600 via-sky-500 to-emerald-500 transition-[width] duration-100 ease-out dark:from-sky-400 dark:via-cyan-400 dark:to-emerald-400"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
