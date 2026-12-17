"use client";

import { useEffect, useRef } from "react";

export interface WipeRequest {
  id: number;
  label: string;
  variant: "section" | "theme-dark" | "theme-light";
  onMidpoint: () => void;
}

interface TransitionCurtainProps {
  request: WipeRequest | null;
  onComplete: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function TransitionCurtain({ request, onComplete }: TransitionCurtainProps) {
  const fillPathRef = useRef<SVGPathElement>(null);
  const rimPathRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!request) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      request.onMidpoint();
      onCompleteRef.current();
      return;
    }

    const enterMs = 210;
    const holdMs = 55;
    const exitMs = 250;
    const totalMs = enterMs + holdMs + exitMs;

    let midpointFired = false;
    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const elapsed = now - start;
      const fillEl = fillPathRef.current;
      const rimEl = rimPathRef.current;
      const labelEl = labelRef.current;

      if (elapsed <= enterMs) {
        // Phase 1: Curved SVG wave sweeps upward from y=100 to y=0
        const t = easeInOutCubic(Math.min(elapsed / enterMs, 1));
        const edgeY = 100 * (1 - t);
        const curveDip = Math.sin(t * Math.PI) * 26;
        const ctrlY = Math.max(-18, edgeY - curveDip);

        fillEl?.setAttribute(
          "d",
          `M 0 ${edgeY.toFixed(2)} Q 50 ${ctrlY.toFixed(2)} 100 ${edgeY.toFixed(2)} L 100 100 L 0 100 Z`
        );
        rimEl?.setAttribute(
          "d",
          `M 0 ${edgeY.toFixed(2)} Q 50 ${ctrlY.toFixed(2)} 100 ${edgeY.toFixed(2)}`
        );
        if (labelEl) {
          const op = Math.max(0, (t - 0.35) / 0.65);
          labelEl.style.opacity = String(op);
          labelEl.style.transform = `translate3d(0, ${((1 - op) * 10).toFixed(1)}px, 0)`;
        }
      } else if (elapsed <= enterMs + holdMs) {
        // Peak cover — fire instant scroll jump or theme toggle cleanly behind curtain
        if (!midpointFired) {
          midpointFired = true;
          request.onMidpoint();
        }
        fillEl?.setAttribute("d", "M 0 0 Q 50 0 100 0 L 100 100 L 0 100 Z");
        rimEl?.setAttribute("d", "M 0 0 Q 50 0 100 0");
        if (labelEl) {
          labelEl.style.opacity = "1";
          labelEl.style.transform = "translate3d(0, 0, 0)";
        }
      } else {
        // Phase 2: Curved bottom edge sweeps upward from y=100 to y=0 revealing destination
        if (!midpointFired) {
          midpointFired = true;
          request.onMidpoint();
        }
        const exitT = easeOutExpo(Math.min((elapsed - enterMs - holdMs) / exitMs, 1));
        const bottomY = 100 * (1 - exitT);
        const curveArc = Math.sin(exitT * Math.PI) * 24;
        const ctrlY = Math.max(-16, bottomY - curveArc);

        fillEl?.setAttribute(
          "d",
          `M 0 0 L 100 0 L 100 ${bottomY.toFixed(2)} Q 50 ${ctrlY.toFixed(2)} 0 ${bottomY.toFixed(2)} Z`
        );
        rimEl?.setAttribute(
          "d",
          `M 0 ${bottomY.toFixed(2)} Q 50 ${ctrlY.toFixed(2)} 100 ${bottomY.toFixed(2)}`
        );
        if (labelEl) {
          const op = Math.max(0, 1 - exitT * 2.2);
          labelEl.style.opacity = String(op);
          labelEl.style.transform = `translate3d(0, ${(-exitT * 14).toFixed(1)}px, 0)`;
        }
      }

      if (elapsed < totalMs) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        onCompleteRef.current();
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [request]);

  if (!request) return null;

  const isLightSweep = request.variant === "theme-light";

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          ref={fillPathRef}
          d="M 0 100 Q 50 100 100 100 L 100 100 L 0 100 Z"
          className={
            isLightSweep
              ? "fill-[#e9eff7]"
              : "fill-[#060b14] dark:fill-[#070d18]"
          }
        />
        <path
          ref={rimPathRef}
          d="M 0 100 Q 50 100 100 100"
          fill="none"
          stroke={isLightSweep ? "#0891b2" : "#22d3ee"}
          strokeWidth="0.45"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        ref={labelRef}
        style={{ opacity: 0 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div
          className={`inline-flex items-center gap-2.5 rounded-lg border px-4 py-2 font-mono text-xs font-semibold tracking-[0.16em] uppercase shadow-2xl ${
            isLightSweep
              ? "border-cyan-600/30 bg-white/95 text-[#0a101f]"
              : "border-cyan-400/35 bg-[#0b111d]/95 text-[#edf4ff]"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
          <span>{request.label}</span>
        </div>
      </div>
    </div>
  );
}
