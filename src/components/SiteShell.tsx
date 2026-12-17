"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { PortfolioContext } from "./PortfolioContext";
import { PrintCvModal } from "./PrintCvModal";
import { ScrollProgressBar } from "./ScrollProgressBar";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [printCvOpen, setPrintCvOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      notify(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
      return next;
    });
  }, [notify]);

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
      openPrintCv: () => setPrintCvOpen(true),
      notify,
    }),
    [notify, theme, toggleTheme]
  );

  return (
    <PortfolioContext.Provider value={contextValue}>
      <div
        id="top"
        className="relative flex min-h-screen flex-col overflow-x-clip bg-[#f7f5fc] text-[#120d21] transition-colors duration-300 dark:bg-[#0b0714] dark:text-[#f8f6ff]"
      >
        <LoadingScreen />
        <ScrollProgressBar />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />

        <main className="no-print relative z-10 flex-1 pt-24">{children}</main>

        <Footer />

        <PrintCvModal
          isOpen={printCvOpen}
          onClose={() => setPrintCvOpen(false)}
        />

        <CommandPalette
          isOpen={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenPrintCv={() => setPrintCvOpen(true)}
          onNotify={notify}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="no-print animate-fade-up fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-[#140e24] px-4 py-2 font-mono text-xs text-white shadow-xl dark:border-purple-400/30 dark:bg-white dark:text-[#120d21]">
              <CheckCircle2 className="h-3.5 w-3.5 text-purple-400 dark:text-purple-600" />
              <span>{toast}</span>
            </div>
          </div>
        )}
      </div>
    </PortfolioContext.Provider>
  );
}
