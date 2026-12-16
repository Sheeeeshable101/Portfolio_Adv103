"use client";

import { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees (kept subtle for a professional feel) */
  maxTilt?: number;
  /** Subtle ambient shadow glow tint on hover */
  glowColor?: string;
  /** Lift distance on hover in px */
  liftPx?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 5.5,
  glowColor = "rgba(2, 132, 199, 0.16)",
  liftPx = 6,
}: Tilt3DCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);
    setState({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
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
            ? `rotateX(${state.rx}deg) rotateY(${state.ry}deg) translate3d(0, -${liftPx}px, 8px)`
            : "rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
          boxShadow: state.active
            ? `0 24px 44px -18px rgba(15, 23, 42, 0.22), 0 10px 26px -14px ${glowColor}`
            : undefined,
          transition: state.active
            ? "transform 110ms ease-out, box-shadow 260ms ease, border-color 240ms ease"
            : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 460ms ease, border-color 280ms ease",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Subtle studio specular light sheen across the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${state.gx}% ${state.gy}%, rgba(255, 255, 255, 0.16), transparent 62%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
