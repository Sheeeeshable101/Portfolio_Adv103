"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  Building2,
  Code2,
  Copy,
  FileText,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  Utensils,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface CommandAction {
  id: string;
  group: "Sections" | "Actions";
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
  onNavigateSection: (sectionId: string, label?: string) => void;
  onNotify: (message: string) => void;
}

export function CommandPalette({
  isOpen,
  theme,
  onClose,
  onToggleTheme,
  onNavigateSection,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const { personal, tourJournals, tourLunchStop } = portfolioData;

    const jumpTo = (id: string, label: string) => {
      onClose();
      onNavigateSection(id, label);
    };

    const list: CommandAction[] = [
      {
        id: "sec-top",
        group: "Sections",
        label: "Overview (Top)",
        hint: "Section",
        keywords: "home top overview start",
        perform: () => jumpTo("top", "Overview"),
      },
      {
        id: "sec-about",
        group: "Sections",
        label: "Profile & Curriculum Vitae",
        hint: "Section",
        keywords: "about bio profile cv personal data",
        perform: () => jumpTo("about", "Profile & CV"),
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Tech Stack",
        hint: "Section",
        keywords: "tech stack skills html css javascript c++ github",
        perform: () => jumpTo("skills", "Tech Stack"),
      },
      {
        id: "sec-background",
        group: "Sections",
        label: "Experience & Education",
        hint: "Section",
        keywords: "experience school librarian clerk education holy cross bsit",
        perform: () => jumpTo("background", "Experience & Education"),
      },
      ...tourJournals.map((visit) => ({
        id: `visit-${visit.id}`,
        group: "Sections" as const,
        label: `${visit.title} — Visit, Photos & Reflection`,
        hint: "Visit",
        keywords: `${visit.title} ${visit.subtitle} ${visit.location} photos reflection`,
        perform: () => jumpTo(visit.id, visit.title),
      })),
      {
        id: `visit-${tourLunchStop.id}`,
        group: "Sections" as const,
        label: `${tourLunchStop.title} — ${tourLunchStop.location}`,
        hint: "Lunch",
        keywords: "lunch buffet 101 buffet101 sm lanang food tour break",
        perform: () => jumpTo(tourLunchStop.id, tourLunchStop.title),
      },
      {
        id: "sec-certificate",
        group: "Sections",
        label: "Educational Tour Certificate",
        hint: "Section",
        keywords: "certificate completion credential world of adventures",
        perform: () => jumpTo("certificate", "Certificate"),
      },
      {
        id: "sec-documents",
        group: "Sections",
        label: "Journal, Evaluation & Permit",
        hint: "Section",
        keywords: "documents learning journal handwritten notes evaluation survey permit",
        perform: () => jumpTo("documents", "Documents"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        label: "Contact",
        hint: "Section",
        keywords: "contact email phone message form",
        perform: () => jumpTo("contact", "Contact"),
      },
      {
        id: "pref-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: theme === "dark" ? "Light" : "Dark",
        keywords: "theme light dark mode toggle",
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    if (personal.email) {
      list.push({
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${personal.email})`,
        hint: "Copy",
        keywords: "copy email mail gmail",
        perform: () => {
          void copyToClipboard(personal.email).then((ok) => {
            onNotify(ok ? `Copied ${personal.email}` : "Copy unavailable");
          });
          onClose();
        },
      });
    }

    if (personal.phone) {
      list.push({
        id: "act-phone",
        group: "Actions",
        label: `Copy Phone (${personal.phone})`,
        hint: "Copy",
        keywords: "copy phone number mobile contact",
        perform: () => {
          void copyToClipboard(personal.phone).then((ok) => {
            onNotify(ok ? `Copied ${personal.phone}` : "Copy unavailable");
          });
          onClose();
        },
      });
    }

    return list;
  }, [onClose, onNavigateSection, onNotify, onToggleTheme, theme]);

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

  const renderIcon = (action: CommandAction, selected: boolean) => {
    const cls = selected
      ? "h-4 w-4 text-[#05080f]"
      : "h-4 w-4 text-cyan-600 dark:text-cyan-400";
    if (action.id === "sec-top") return <Home className={cls} />;
    if (action.id === "sec-about") return <User className={cls} />;
    if (action.id === "sec-skills") return <Code2 className={cls} />;
    if (action.id === "sec-background") return <Briefcase className={cls} />;
    if (action.id === `visit-${portfolioData.tourLunchStop.id}`) {
      return <Utensils className={cls} />;
    }
    if (action.id.startsWith("visit-")) return <Building2 className={cls} />;
    if (action.id === "sec-certificate") return <Award className={cls} />;
    if (action.id === "sec-documents") return <FileText className={cls} />;
    if (action.id === "sec-contact") return <Mail className={cls} />;
    if (action.id === "pref-theme") {
      return theme === "dark" ? (
        <Sun className={selected ? "h-4 w-4 text-[#05080f]" : "h-4 w-4 text-amber-300"} />
      ) : (
        <Moon className={cls} />
      );
    }
    return <Copy className={cls} />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#05080f]/75 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-3d w-full max-w-lg overflow-hidden rounded-xl border border-cyan-500/25 bg-white shadow-2xl dark:border-cyan-400/25 dark:bg-[#0b111d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-900/10 px-4 py-3.5 dark:border-cyan-400/15">
          <Search className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search sections or quick actions..."
            className="w-full bg-transparent text-sm text-[#0a101f] placeholder:text-[#4b5870]/65 focus:outline-none dark:text-[#edf4ff] dark:placeholder:text-[#8496b2]/65"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="rounded-md p-1 text-[#4b5870] hover:bg-slate-100 hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-[#4b5870] dark:text-[#8496b2]">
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
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-cyan-400 font-medium text-[#05080f]"
                      : "text-[#0a101f] hover:bg-slate-900/[0.04] dark:text-[#c9d6ea] dark:hover:bg-cyan-400/[0.08]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {renderIcon(action, isSelected)}
                    <span>{action.label}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? "text-[#05080f]/75" : "text-[#4b5870] dark:text-[#8496b2]"
                    }`}
                  >
                    {action.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-900/10 bg-[#e9eff7] px-4 py-2 text-[11px] text-[#4b5870] dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#8496b2]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
          <span className="font-medium text-cyan-700 dark:text-cyan-400">Quick Search</span>
        </div>
      </div>
    </div>
  );
}
