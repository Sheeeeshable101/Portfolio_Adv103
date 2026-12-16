"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  Copy,
  Hash,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface CommandAction {
  id: string;
  group: "Sections" | "Tour Stops" | "Preferences";
  label: string;
  hint: string;
  keywords: string;
  perform: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  theme: "light" | "dark";
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenPrintCv: () => void;
  onNotify: (message: string) => void;
}

export function CommandPalette({
  isOpen,
  theme,
  onClose,
  onToggleTheme,
  onOpenPrintCv,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const { personal, tourJournals } = portfolioData;

    const jumpTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const list: CommandAction[] = [
      {
        id: "nav-top",
        group: "Sections",
        label: "Back to Top — Overview",
        hint: "#top",
        keywords: "home top overview hero",
        perform: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
      {
        id: "nav-about",
        group: "Sections",
        label: "About, Tech Stack & CV",
        hint: "#about",
        keywords: "about bio cv tech stack html css javascript c++ github librarian",
        perform: () => jumpTo("about"),
      },
      {
        id: "nav-education",
        group: "Sections",
        label: "Educational Background",
        hint: "#education",
        keywords: "education school holy cross assumption college bsit",
        perform: () => jumpTo("education"),
      },
      {
        id: "nav-journey",
        group: "Sections",
        label: "Interactive Davao Tour Route",
        hint: "#journey",
        keywords: "route map itinerary journey davao stops",
        perform: () => jumpTo("journey"),
      },
      ...tourJournals.map((entry) => ({
        id: `stop-${entry.id}`,
        group: "Tour Stops" as const,
        label: `${entry.title} — Journal & Photos`,
        hint: `#${entry.id}`,
        keywords: `${entry.title} ${entry.subtitle} ${entry.location} photos reflection`,
        perform: () => jumpTo(entry.id),
      })),
      {
        id: "nav-certificates",
        group: "Sections",
        label: "Educational Tour Certificate",
        hint: "#certificates",
        keywords: "certificate credential completion world of adventures",
        perform: () => jumpTo("certificates"),
      },
      {
        id: "nav-documents",
        group: "Sections",
        label: "Learning Journal Scans, Survey & Exam Permit",
        hint: "#documents",
        keywords: "journal handwritten notes survey evaluation exam permit hcdc",
        perform: () => jumpTo("documents"),
      },
      {
        id: "nav-contact",
        group: "Sections",
        label: "Contact Form",
        hint: "#contact",
        keywords: "contact email message",
        perform: () => jumpTo("contact"),
      },
      {
        id: "act-print-cv",
        group: "Preferences",
        label: "Print / Save Curriculum Vitae (PDF)",
        hint: "Export",
        keywords: "print pdf cv resume export download",
        perform: () => {
          onClose();
          onOpenPrintCv();
        },
      },
      {
        id: "pref-theme",
        group: "Preferences",
        label: theme === "dark" ? "Switch to Studio Light Mode" : "Switch to Midnight Dark Mode",
        hint: theme === "dark" ? "Light" : "Dark",
        keywords: "theme light dark mode toggle appearance",
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    if (personal.email) {
      list.push({
        id: "act-email",
        group: "Preferences",
        label: `Copy Email (${personal.email})`,
        hint: "Clipboard",
        keywords: "copy email mail gmail",
        perform: () => {
          navigator.clipboard?.writeText(personal.email).catch(() => {});
          onNotify(`Copied ${personal.email}`);
          onClose();
        },
      });
    }

    if (personal.phone) {
      list.push({
        id: "act-phone",
        group: "Preferences",
        label: `Copy Phone (${personal.phone})`,
        hint: "Clipboard",
        keywords: "copy phone number mobile contact",
        perform: () => {
          navigator.clipboard?.writeText(personal.phone).catch(() => {});
          onNotify(`Copied ${personal.phone}`);
          onClose();
        },
      });
    }

    if (personal.socials.github) {
      list.push({
        id: "act-github",
        group: "Preferences",
        label: "Open GitHub",
        hint: "External",
        keywords: "github code",
        perform: () => {
          window.open(personal.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      });
    }

    return list;
  }, [onClose, onNotify, onOpenPrintCv, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const activeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].perform();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  const renderIcon = (action: CommandAction) => {
    if (action.id === "pref-theme") {
      return theme === "dark" ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-sky-600" />
      );
    }
    if (action.id === "act-print-cv")
      return <Printer className="h-4 w-4 text-sky-600 dark:text-sky-400" />;
    if (action.id === "nav-journey")
      return <Compass className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />;
    if (action.group === "Tour Stops") {
      return <Building2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />;
    }
    if (action.id === "nav-certificates") {
      return <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
    }
    if (action.id === "act-email" || action.id === "act-phone")
      return <Copy className="h-4 w-4 text-zinc-500" />;
    if (action.id === "act-github")
      return <ArrowUpRight className="h-4 w-4 text-zinc-500" />;
    return <Hash className="h-4 w-4 text-zinc-400" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick index palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/45 px-4 pt-[12vh] backdrop-blur-sm dark:bg-black/70"
      onClick={onClose}
    >
      <div
        className="animate-modal-3d w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-900/15 bg-white shadow-2xl dark:border-white/15 dark:bg-[#111114]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-900/10 px-4 py-3.5 dark:border-white/10">
          <Search className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to Jairosoft, PLDT, Certificate, or switch theme..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick index"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-zinc-500">
              No matches for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((action, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={action.perform}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {renderIcon(action)}
                    <span className="font-medium">{action.label}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected
                        ? "text-zinc-300 dark:text-zinc-600"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {action.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-900/10 bg-[#f8f8f6] px-4 py-2.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-[#0c0c0f]">
          <div className="flex items-center gap-3">
            <span>↑↓ Move</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
          <span>
            {portfolioData.personal.brandMark} · {portfolioData.personal.edition}
          </span>
        </div>
      </div>
    </div>
  );
}
