"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface PixelCell {
  col: number;
  row: number;
  delay: number;
  accent: boolean;
}

export function LoadingScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"glitch" | "pixel-exit" | "done">("glitch");
  const skippedRef = useRef(false);

  const dismissNow = useCallback(() => {
    skippedRef.current = true;
    setPhase("done");
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => setPhase("done"), 90);
      return () => window.clearTimeout(t);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissNow();
    };
    window.addEventListener("keydown", onKey);

    const canvas = canvasRef.current;
    if (!canvas) {
      const fallback = window.setTimeout(() => setPhase("done"), 600);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(fallback);
      };
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      const fallback = window.setTimeout(() => setPhase("done"), 600);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(fallback);
      };
    }

    const isDark = document.documentElement.classList.contains("dark");
    const bgHex = isDark ? "#05080f" : "#e8f0f8";
    const cellStroke = isDark ? "rgba(34, 211, 238, 0.14)" : "rgba(14, 116, 144, 0.22)";
    const accentPrimary = isDark ? "#22d3ee" : "#0891b2";
    const accentSecondary = isDark ? "#38bdf8" : "#0284c7";
    const scanColor = isDark ? "rgba(34, 211, 238, 0.045)" : "rgba(14, 116, 144, 0.09)";

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    configureSize();
    window.addEventListener("resize", configureSize);

    // Deterministic pseudo-random helper for crisp repeatable pixel choreography
    const hash = (x: number, y: number) => {
      const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return s - Math.floor(s);
    };

    const cols = width < 640 ? 10 : 18;
    const cellW = Math.ceil(width / cols);
    const rows = Math.ceil(height / cellW);
    const cells: PixelCell[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const diag = (c / Math.max(cols - 1, 1) + r / Math.max(rows - 1, 1)) * 0.5;
        const jitter = hash(c + 3, r + 7) * 0.24;
        cells.push({
          col: c,
          row: r,
          delay: diag * 0.62 + jitter,
          accent: hash(c * 5, r * 11) > 0.78,
        });
      }
    }

    const introDuration = 680;
    const pixelExitDuration = 420;
    const startTime = performance.now();
    let rafId = 0;
    let enteredExit = false;

    const draw = (now: number) => {
      if (skippedRef.current) return;
      const elapsed = now - startTime;

      if (elapsed < introDuration) {
        const t = Math.min(elapsed / introDuration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(Math.round(eased * 100));

        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, width, height);

        // Subtle tech micro-grid
        ctx.strokeStyle = scanColor;
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x + 0.5, 0);
          ctx.lineTo(x + 0.5, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y + 0.5);
          ctx.lineTo(width, y + 0.5);
          ctx.stroke();
        }

        // Fast horizontal scan sweep
        const sweepY = ((elapsed * 0.85) % (height + 160)) - 80;
        const grad = ctx.createLinearGradient(0, sweepY - 60, 0, sweepY + 60);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, isDark ? "rgba(34, 211, 238, 0.08)" : "rgba(8, 145, 178, 0.07)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(0, sweepY - 60, width, 120);

        // Restrained nclud-style canvas glitch slices (pulsed briefly)
        const glitchWindow = Math.sin(t * Math.PI * 5);
        if (glitchWindow > 0.32 && t < 0.92) {
          const sliceCount = 5;
          for (let i = 0; i < sliceCount; i++) {
            const seed = Math.floor(elapsed / 42) + i * 17;
            const sy = hash(seed, 1) * height;
            const sh = 2 + hash(seed, 2) * 14;
            const sx = hash(seed, 3) * (width * 0.55);
            const sw = 48 + hash(seed, 4) * (width * 0.35);
            const offset = (hash(seed, 5) - 0.5) * 28;

            ctx.fillStyle =
              i % 2 === 0
                ? isDark
                  ? "rgba(34, 211, 238, 0.16)"
                  : "rgba(8, 145, 178, 0.14)"
                : isDark
                  ? "rgba(56, 189, 248, 0.11)"
                  : "rgba(14, 116, 144, 0.1)";
            ctx.fillRect(sx + offset, sy, sw, sh);

            // Crisp 1px chromatic highlight edge
            ctx.fillStyle = accentPrimary;
            ctx.globalAlpha = 0.45;
            ctx.fillRect(sx + offset, sy, Math.min(sw * 0.35, 90), 1.5);
            ctx.globalAlpha = 1;
          }
        }

        // Sparse pixel-fill accents pulsing into place before dissolve
        const activeCount = Math.floor(eased * 16);
        for (let i = 0; i < activeCount; i++) {
          const idx = Math.floor(hash(i + 11, 23) * cells.length);
          const cell = cells[idx];
          if (!cell) continue;
          ctx.fillStyle = isDark ? "rgba(34, 211, 238, 0.08)" : "rgba(8, 145, 178, 0.08)";
          ctx.fillRect(cell.col * cellW, cell.row * cellW, cellW - 1, cellW - 1);
        }

        rafId = window.requestAnimationFrame(draw);
        return;
      }

      // Phase 2: Diagonal pixel-fill dissolve transition (vs-goods.store inspired)
      if (!enteredExit) {
        enteredExit = true;
        setProgress(100);
        setPhase("pixel-exit");
      }

      const exitElapsed = elapsed - introDuration;
      const exitT = Math.min(exitElapsed / pixelExitDuration, 1);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const localT = (exitT - cell.delay * 0.72) / 0.28;
        const x = cell.col * cellW;
        const y = cell.row * cellW;

        if (localT <= 0) {
          // Solid tile waiting to dissolve
          ctx.fillStyle = bgHex;
          ctx.fillRect(x, y, cellW + 1, cellW + 1);
          ctx.strokeStyle = cellStroke;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(x + 0.5, y + 0.5, cellW, cellW);
        } else if (localT < 1) {
          // Active pixel-fill flash & crisp scale-out
          const shrink = 1 - localT * localT;
          const size = Math.max(0, cellW * shrink);
          const pad = (cellW - size) * 0.5;

          if (localT < 0.42 && cell.accent) {
            ctx.fillStyle = accentPrimary;
            ctx.globalAlpha = (1 - localT) * 0.75;
            ctx.fillRect(x + pad, y + pad, size, size);
            ctx.globalAlpha = 1;
          } else {
            ctx.fillStyle = bgHex;
            ctx.fillRect(x + pad, y + pad, size, size);
            ctx.strokeStyle = localT < 0.55 ? accentSecondary : cellStroke;
            ctx.globalAlpha = 1 - localT;
            ctx.lineWidth = 1;
            ctx.strokeRect(x + pad + 0.5, y + pad + 0.5, size, size);
            ctx.globalAlpha = 1;
          }
        }
      }

      if (exitT < 1) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        setPhase("done");
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", configureSize);
      window.removeEventListener("keydown", onKey);
    };
  }, [dismissNow]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      onClick={dismissNow}
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 ${
        phase === "pixel-exit" ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      {/* Crisp Center Telemetry Card (fades swiftly into the pixel dissolve) */}
      <div
        style={{
          transform:
            phase === "pixel-exit"
              ? "perspective(1000px) translate3d(0, -14px, 32px) rotateX(6deg) scale(0.96)"
              : "perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) scale(1)",
          opacity: phase === "pixel-exit" ? 0 : 1,
          transition:
            "transform 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out",
        }}
        className="tech-panel tech-brackets relative z-10 w-full max-w-xs rounded-xl border border-cyan-600/30 p-5 shadow-2xl dark:border-cyan-400/30"
      >
        <div className="flex items-center justify-between text-xs">
          <span
            className="glitch-text inline-flex items-center gap-2 font-semibold text-[#0a101f] dark:text-[#edf4ff]"
            data-text={portfolioData.personal.fullName}
          >
            <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
            Alfonz Toong
          </span>
          <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        <div className="mt-3.5 h-[3px] w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-cyan-400/15">
          <div
            className="h-full rounded-full bg-cyan-600 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-[width] duration-75 ease-out dark:bg-cyan-400"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#4b5870] dark:text-[#8496b2]">
          <span>{progress < 96 ? "Loading Portfolio..." : "Ready"}</span>
          <span>{portfolioData.personal.edition}</span>
        </div>
      </div>
    </div>
  );
}
