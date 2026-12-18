"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AmbientTech3DCanvas } from "./AmbientTech3DCanvas";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { LoadingScreen } from "./LoadingScreen";
import { PortfolioContext } from "./PortfolioContext";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { SidebarNav } from "./SidebarNav";
import { TransitionCurtain, type WipeRequest } from "./TransitionCurtain";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [toast, setToast] = useState<string | null>(null);
  const [wipeRequest, setWipeRequest] = useState<WipeRequest | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const wipeSeqRef = useRef(0);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    const syncId = window.requestAnimationFrame(() => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    });
    return () => window.cancelAnimationFrame(syncId);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerWipe = useCallback(
    (
      label: string,
      variant: WipeRequest["variant"],
      onMidpoint: () => void
    ) => {
      wipeSeqRef.current += 1;
      setWipeRequest({
        id: wipeSeqRef.current,
        label,
        variant,
        onMidpoint,
      });
    },
    []
  );

  const clearWipe = useCallback(() => {
    setWipeRequest(null);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      setTheme(next);
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      notify(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
    };

    triggerWipe(
      next === "dark" ? "Dark Mode" : "Light Mode",
      next === "dark" ? "theme-dark" : "theme-light",
      applyTheme
    );
  }, [notify, theme, triggerWipe]);

  const navigateToSection = useCallback(
    (sectionId: string, label?: string) => {
      if (window.location.pathname !== "/") {
        router.push(`/#${sectionId}`);
        return;
      }

      const targetEl = sectionId === "top" ? null : document.getElementById(sectionId);
      const isAlreadyNear =
        sectionId === "top"
          ? window.scrollY < 48
          : targetEl
            ? Math.abs(targetEl.getBoundingClientRect().top) < 64
            : false;

      if (isAlreadyNear) {
        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          targetEl?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      const displayLabel = label || "Section";
      window.dispatchEvent(
        new CustomEvent("portfolio:navigate-section", { detail: { sectionId } })
      );

      triggerWipe(displayLabel, "section", () => {
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";

        const scrollToTarget = () => {
          if (sectionId === "top") {
            window.scrollTo(0, 0);
            window.history.replaceState(null, "", "/");
          } else {
            const el = document.getElementById(sectionId);
            if (el) {
              const topOffset = window.innerWidth < 1024 ? 64 : 16;
              const y = el.getBoundingClientRect().top + window.scrollY - topOffset;
              window.scrollTo(0, Math.max(0, y));
              window.history.replaceState(null, "", `/#${sectionId}`);
            }
          }
          window.dispatchEvent(new Event("scroll"));
          window.requestAnimationFrame(() => {
            html.style.scrollBehavior = prevBehavior;
          });
        };

        if (sectionId !== "top" && !document.getElementById(sectionId)) {
          window.requestAnimationFrame(scrollToTarget);
        } else {
          scrollToTarget();
        }
      });
    },
    [router, triggerWipe]
  );

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const contextValue = useMemo(
    () => ({
      theme,
      toggleTheme,
      openCommandPalette: () => setPaletteOpen(true),
      navigateToSection,
      notify,
    }),
    [navigateToSection, notify, theme, toggleTheme]
  );

  return (
    <PortfolioContext.Provider value={contextValue}>
      <div
        id="top"
        className="bg-tech-grid relative min-h-screen bg-[#e8f0f8] text-[#0a101f] transition-colors duration-300 dark:bg-[#05080f] dark:text-[#edf4ff]"
      >
        <AmbientTech3DCanvas />
        <LoadingScreen />
        <TransitionCurtain request={wipeRequest} onComplete={clearWipe} />
        <ScrollProgressBar />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col lg:flex-row">
          <SidebarNav
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onNavigateSection={navigateToSection}
            onNotify={notify}
          />

          <div className="flex min-w-0 flex-1 flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>

        {paletteOpen && (
          <CommandPalette
            isOpen={paletteOpen}
            theme={theme}
            onClose={() => setPaletteOpen(false)}
            onToggleTheme={toggleTheme}
            onNavigateSection={navigateToSection}
            onNotify={notify}
          />
        )}

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="no-print animate-fade-up fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-[#0b111d] px-4 py-2 font-mono text-xs text-white shadow-xl dark:bg-[#edf4ff] dark:text-[#05080f]">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 dark:text-cyan-700" />
              <span>{toast}</span>
            </div>
          </div>
        )}
      </div>
    </PortfolioContext.Provider>
  );
}
