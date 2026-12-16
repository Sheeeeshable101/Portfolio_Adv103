"use client";

import { useRef, useState } from "react";
import type { TechStackItem } from "@/data/portfolio";

interface TechTheme {
  accentHex: string;
  glowRgba: string;
  pedestalBg: string;
  pedestalEdge: string;
  badgeRing: string;
}

const TECH_THEMES: Record<string, TechTheme> = {
  HTML: {
    accentHex: "#E44D26",
    glowRgba: "rgba(228, 77, 38, 0.3)",
    pedestalBg: "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,241,235,0.95) 100%)",
    pedestalEdge:
      "0 4px 0 #c9411e, 0 7px 0 #942b11, 0 14px 24px -6px rgba(228, 77, 38, 0.42)",
    badgeRing: "rgba(228, 77, 38, 0.5)",
  },
  CSS: {
    accentHex: "#1572B6",
    glowRgba: "rgba(21, 114, 182, 0.3)",
    pedestalBg: "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(235,247,255,0.95) 100%)",
    pedestalEdge:
      "0 4px 0 #13629c, 0 7px 0 #0c446e, 0 14px 24px -6px rgba(21, 114, 182, 0.42)",
    badgeRing: "rgba(21, 114, 182, 0.5)",
  },
  JavaScript: {
    accentHex: "#EAB308",
    glowRgba: "rgba(234, 179, 8, 0.3)",
    pedestalBg: "linear-gradient(155deg, #fef08a 0%, #f7df1e 100%)",
    pedestalEdge:
      "0 4px 0 #ca8a04, 0 7px 0 #854d0e, 0 14px 24px -6px rgba(234, 179, 8, 0.42)",
    badgeRing: "rgba(234, 179, 8, 0.55)",
  },
  "C++": {
    accentHex: "#00599C",
    glowRgba: "rgba(0, 89, 156, 0.32)",
    pedestalBg: "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(235,244,255,0.95) 100%)",
    pedestalEdge:
      "0 4px 0 #004780, 0 7px 0 #002d54, 0 14px 24px -6px rgba(0, 89, 156, 0.45)",
    badgeRing: "rgba(0, 89, 156, 0.55)",
  },
  GitHub: {
    accentHex: "#64748B",
    glowRgba: "rgba(100, 116, 139, 0.28)",
    pedestalBg: "linear-gradient(155deg, #2b313c 0%, #161b22 65%, #0d1117 100%)",
    pedestalEdge:
      "0 4px 0 #090c10, 0 7px 0 #030507, 0 14px 24px -6px rgba(15, 23, 42, 0.52)",
    badgeRing: "rgba(148, 163, 184, 0.45)",
  },
};

function TechLogoSvg({ name }: { name: string }) {
  switch (name) {
    case "HTML":
      return (
        <svg
          viewBox="0 0 128 128"
          className="h-9 w-9 drop-shadow-[0_4px_5px_rgba(0,0,0,0.32)]"
          aria-hidden="true"
        >
          <path
            fill="#E44D26"
            d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"
          />
          <path
            fill="#F16529"
            d="M64 116.8l36.378-10.086 8.559-95.878H64z"
          />
          <path
            fill="#EBEBEB"
            d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"
          />
          <path
            fill="#FFFFFF"
            d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"
          />
        </svg>
      );
    case "CSS":
      return (
        <svg
          viewBox="0 0 128 128"
          className="h-9 w-9 drop-shadow-[0_4px_5px_rgba(0,0,0,0.32)]"
          aria-hidden="true"
        >
          <path
            fill="#1572B6"
            d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"
          />
          <path
            fill="#33A9DC"
            d="M64 116.8l36.378-10.086 8.559-95.878H64z"
          />
          <path
            fill="#EBEBEB"
            d="M64 23.553v13.762H30.756l-.276-3.092-.628-6.978-.329-3.692zm0 27.856v13.763H48.208l-.276-3.092-.628-6.978-.329-3.693zm0 35.743v14.319l-28.193-7.826-1.928-21.609h13.817l.979 10.975 15.327 4.14z"
          />
          <path
            fill="#FFFFFF"
            d="M64 51.409h18.202l1.258-14.094H64V23.553h34.511l-.33 3.692-3.382 37.927H64zm0 13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696H64z"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg
          viewBox="0 0 64 64"
          className="h-9 w-9 drop-shadow-[0_2px_3px_rgba(0,0,0,0.2)]"
          aria-hidden="true"
        >
          <rect width="64" height="64" rx="10" fill="#F7DF1E" />
          <path
            d="M36.8 49.4c1.3 2.1 3 3.7 6 3.7 2.5 0 4.1-1.3 4.1-3 0-2.1-1.7-2.8-4.5-4l-1.5-.7c-4.4-1.9-7.4-4.2-7.4-9.2 0-4.6 3.5-8.1 8.9-8.1 3.9 0 6.7 1.3 8.7 4.9l-4.7 3c-1-1.9-2.2-2.6-4-2.6-1.8 0-3 1.2-3 2.6 0 1.8 1.2 2.6 3.8 3.7l1.5.7c5.2 2.2 8.2 4.5 8.2 9.6 0 5.5-4.3 8.5-10.1 8.5-5.7 0-9.3-2.7-11.1-6.2l5.1-2.9zm-21.5.5c1 1.7 1.9 3.2 4 3.2 2 0 3.3-.8 3.3-3.9V28.7h6.2v20.6c0 6.3-3.7 9.1-9 9.1-4.8 0-7.7-2.5-9.1-5.5l4.6-3z"
            fill="#111317"
          />
        </svg>
      );
    case "C++":
      return (
        <svg
          viewBox="0 0 128 128"
          className="h-9 w-9 drop-shadow-[0_4px_5px_rgba(0,0,0,0.34)]"
          aria-hidden="true"
        >
          <path
            fill="#659AD2"
            d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z"
          />
          <path
            fill="#004482"
            d="M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z"
          />
          <path
            fill="#00599C"
            d="M117.3 33.3L64 64l53.3 30.7c.4-.9.6-1.9.6-2.8V36.1c0-.9-.1-1.9-.6-2.8z"
          />
          <path
            fill="#FFFFFF"
            d="M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6z"
          />
          <path
            fill="#FFFFFF"
            d="M97 66.2h-4.4v4.4h-4.2v-4.4H84V62h4.4v-4.4h4.2V62H97v4.2zm16.6 0h-4.4v4.4H105v-4.4h-4.4V62h4.4v-4.4h4.2V62h4.4v4.2z"
          />
        </svg>
      );
    case "GitHub":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-9 w-9 fill-white drop-shadow-[0_4px_5px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    default:
      return (
        <span className="font-mono text-base font-bold text-white">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

function TechStack3DCard({ item, index }: { item: TechStackItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const theme = TECH_THEMES[item.name] ?? TECH_THEMES.GitHub;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Smooth 3D tilt angle (-13deg to +13deg)
    const ry = (px - 0.5) * 24;
    const rx = (0.5 - py) * 24;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div style={{ perspective: "900px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          boxShadow: tilt.active
            ? `0 22px 38px -14px ${theme.glowRgba}, 0 8px 18px -10px rgba(0, 0, 0, 0.25)`
            : undefined,
          borderColor: tilt.active ? theme.badgeRing : undefined,
          transition: tilt.active
            ? "transform 90ms ease-out, box-shadow 220ms ease, border-color 220ms ease"
            : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms ease, border-color 280ms ease",
        }}
        className="group relative flex flex-col items-center rounded-2xl border border-zinc-900/12 bg-white px-4 pt-6 pb-5 text-center shadow-sm select-none dark:border-white/12 dark:bg-[#101217]"
      >
        {/* Dynamic specular glare overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(180px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 65%)`,
          }}
        />

        {/* Ambient brand glow behind pedestal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 h-14 w-14 rounded-full blur-xl transition-opacity duration-300"
          style={{
            backgroundColor: theme.accentHex,
            opacity: tilt.active ? 0.32 : 0.14,
            transform: "translateZ(4px)",
          }}
        />

        {/* Sculpted 3D Keycap Pedestal floating off the card */}
        <div
          style={{
            transform: tilt.active ? "translateZ(36px) scale(1.07)" : "translateZ(20px)",
            transformStyle: "preserve-3d",
            background: theme.pedestalBg,
            boxShadow: theme.pedestalEdge,
            animationDelay: `${index * 380}ms`,
            transition:
              "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 340ms ease",
          }}
          className={`relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 ${
            tilt.active ? "" : "animate-float-3d"
          }`}
        >
          {/* Top glossy bevel reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 top-1 h-5 rounded-t-xl bg-gradient-to-b from-white/40 to-transparent"
          />
          {/* Floating inner logo layer */}
          <div style={{ transform: "translateZ(14px)" }} className="relative z-10">
            <TechLogoSvg name={item.name} />
          </div>
        </div>

        {/* Floating Typography Layer */}
        <div style={{ transform: "translateZ(16px)" }} className="relative z-10">
          <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {item.name}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            {item.category}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TechStack3DProps {
  items: TechStackItem[];
}

export function TechStack3D({ items }: TechStack3DProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {items.map((item, index) => (
        <TechStack3DCard key={item.name} item={item} index={index} />
      ))}
    </div>
  );
}
