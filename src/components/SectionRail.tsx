"use client";

import { useEffect, useState } from "react";

const RAIL_SECTIONS = [
  { id: "top", label: "Home" },
  { id: "about", label: "Profile & CV" },
  { id: "journey", label: "Tour Route" },
  { id: "jairosoft", label: "Jairosoft" },
  { id: "pldt", label: "PLDT VITRO" },
  { id: "certificates", label: "Certificate" },
  { id: "documents", label: "Documents" },
  { id: "contact", label: "Contact" },
] as const;

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    RAIL_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Page section indicator"
      className="no-print fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {RAIL_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Jump to ${section.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase transition-all duration-200 ${
                isActive
                  ? "bg-sky-500/15 text-sky-600 opacity-100 dark:text-sky-300"
                  : "translate-x-2 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 dark:text-slate-400"
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-6 w-1.5 bg-gradient-to-b from-sky-500 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                  : "h-2 w-1.5 bg-slate-300 group-hover:bg-sky-500 dark:bg-white/20 dark:group-hover:bg-sky-400"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
