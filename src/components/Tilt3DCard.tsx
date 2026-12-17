"use client";

import { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees (kept subtle for a professional feel) */
  maxTilt?: number;
  /** Lift distance on hover in px */
  liftPx?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 4.5,
  liftPx = 5,
}: Tilt3DCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);
    setState({ rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setState({ rx: 0, ry: 0, active: false });
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          transform: state.active
            ? `rotateX(${state.rx}deg) rotateY(${state.ry}deg) translate3d(0, -${liftPx}px, 6px)`
            : "rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
          boxShadow: state.active
            ? "0 20px 36px -18px rgba(15, 23, 42, 0.22)"
            : undefined,
          transition: state.active
            ? "transform 110ms ease-out, box-shadow 240ms ease, border-color 220ms ease"
            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms ease, border-color 260ms ease",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
