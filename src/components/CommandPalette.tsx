"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  Copy,
  FileText,
  Home,
  Mail,
  Moon,
  Printer,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface CommandAction {
  id: string;
  group: "Pages" | "Actions";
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
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const { personal } = portfolioData;

    const goTo = (href: string) => {
      onClose();
      router.push(href);
    };

    const list: CommandAction[] = [
      {
        id: "page-home",
        group: "Pages",
        label: "Home",
        hint: "/",
        keywords: "home overview start index",
        perform: () => goTo("/"),
      },
      {
        id: "page-about",
        group: "Pages",
        label: "About, Tech Stack, Experience & CV",
        hint: "/about",
        keywords: "about bio cv tech stack html css javascript c++ github librarian clerk education",
        perform: () => goTo("/about"),
      },
      {
        id: "page-jairosoft",
        group: "Pages",
        label: "Jairosoft Inc. — Visit, Photos & Reflection",
        hint: "/jairosoft",
        keywords: "jairosoft bubble claude ai r&d photos reflection visit",
        perform: () => goTo("/jairosoft"),
      },
      {
        id: "page-pldt",
        group: "Pages",
        label: "PLDT VITRO Inc. — Visit, Photos & Reflection",
        hint: "/pldt",
        keywords: "pldt vitro data center ups cooling fire security photos reflection visit",
        perform: () => goTo("/pldt"),
      },
      {
        id: "page-certificate",
        group: "Pages",
        label: "Educational Tour Certificate",
        hint: "/certificate",
        keywords: "certificate completion credential world of adventures",
        perform: () => goTo("/certificate"),
      },
      {
        id: "page-documents",
        group: "Pages",
        label: "Journal, Evaluation & Exam Permit",
        hint: "/documents",
        keywords: "documents learning journal handwritten notes evaluation survey permit hcdc",
        perform: () => goTo("/documents"),
      },
      {
        id: "page-contact",
        group: "Pages",
        label: "Contact",
        hint: "/contact",
        keywords: "contact email phone message form",
        perform: () => goTo("/contact"),
      },
      {
        id: "act-print-cv",
        group: "Actions",
        label: "Print / Save CV (PDF)",
        hint: "PDF",
        keywords: "print pdf cv resume export download",
        perform: () => {
          onClose();
          onOpenPrintCv();
        },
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
          navigator.clipboard?.writeText(personal.email).catch(() => {});
          onNotify(`Copied ${personal.email}`);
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
          navigator.clipboard?.writeText(personal.phone).catch(() => {});
          onNotify(`Copied ${personal.phone}`);
          onClose();
        },
      });
    }

    if (personal.socials.github) {
      list.push({
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "Link",
        keywords: "github code",
        perform: () => {
          window.open(personal.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      });
    }

    return list;
  }, [onClose, onNotify, onOpenPrintCv, onToggleTheme, router, theme]);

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
    const cls = selected ? "h-4 w-4 text-white" : "h-4 w-4 text-purple-600 dark:text-purple-400";
    switch (action.id) {
      case "page-home":
        return <Home className={cls} />;
      case "page-about":
        return <User className={cls} />;
      case "page-jairosoft":
      case "page-pldt":
        return <Building2 className={cls} />;
      case "page-certificate":
        return <Award className={cls} />;
      case "page-documents":
        return <FileText className={cls} />;
      case "page-contact":
        return <Mail className={cls} />;
      case "act-print-cv":
        return <Printer className={cls} />;
      case "pref-theme":
        return theme === "dark" ? (
          <Sun className={selected ? "h-4 w-4 text-white" : "h-4 w-4 text-amber-300"} />
        ) : (
          <Moon className={cls} />
        );
      case "act-email":
      case "act-phone":
        return <Copy className={cls} />;
      default:
        return <ArrowUpRight className={cls} />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick index palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0b0714]/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-3d w-full max-w-lg overflow-hidden rounded-2xl border border-purple-950/15 bg-white shadow-2xl dark:border-white/15 dark:bg-[#140e24]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-purple-950/10 px-4 py-3.5 dark:border-white/10">
          <Search className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Go to a page or action..."
            className="w-full bg-transparent text-sm text-[#120d21] placeholder:text-[#5a5270]/60 focus:outline-none dark:text-white dark:placeholder:text-[#a89ec0]/60"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick index"
            className="rounded-md p-1 text-[#5a5270] hover:bg-purple-950/5 hover:text-[#120d21] dark:text-[#a89ec0] dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-[#5a5270] dark:text-[#a89ec0]">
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
                      ? "bg-purple-600 text-white"
                      : "text-[#120d21] hover:bg-purple-600/8 dark:text-[#d1c8e6] dark:hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {renderIcon(action, isSelected)}
                    <span className="font-medium">{action.label}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? "text-purple-100" : "text-[#5a5270] dark:text-[#a89ec0]"
                    }`}
                  >
                    {action.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-purple-950/10 bg-[#f7f5fc] px-4 py-2.5 font-mono text-[10px] text-[#5a5270] dark:border-white/10 dark:bg-[#0e091b] dark:text-[#a89ec0]">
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
