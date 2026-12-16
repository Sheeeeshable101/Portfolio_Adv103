"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AboutSection } from "./AboutSection";
import { CommandPalette } from "./CommandPalette";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { PrintCvModal } from "./PrintCvModal";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { SectionRail } from "./SectionRail";
import { TechMarquee } from "./TechMarquee";
import { TourCertificatesSection } from "./TourCertificatesSection";
import { TourDocumentsSection } from "./TourDocumentsSection";
import { TourJourneySection } from "./TourJourneySection";
import { TourJournalsSection } from "./TourJournalsSection";

export function PortfolioClient() {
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
      notify(next === "dark" ? "Switched to Midnight Dark mode" : "Switched to Studio Light mode");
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

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f4f6fb] text-slate-950 transition-colors duration-300 dark:bg-[#06080f] dark:text-slate-100">
      {/* Subtle Ambient Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="animate-aurora absolute -top-44 left-[12%] h-[520px] w-[520px] rounded-full bg-sky-500/14 blur-[130px] dark:bg-sky-500/18" />
        <div
          className="animate-aurora absolute top-[28%] -right-32 h-[480px] w-[480px] rounded-full bg-indigo-500/12 blur-[140px] dark:bg-indigo-500/16"
          style={{ animationDelay: "3.5s" }}
        />
        <div
          className="animate-aurora absolute -bottom-40 left-[22%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[130px] dark:bg-emerald-500/12"
          style={{ animationDelay: "7s" }}
        />
      </div>

      <LoadingScreen />
      <ScrollProgressBar />
      <SectionRail />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main className="no-print relative z-10">
        <HeroSection onOpenPrintCv={() => setPrintCvOpen(true)} />
        <TechMarquee />
        <AboutSection onOpenPrintCv={() => setPrintCvOpen(true)} />
        <TourJourneySection />
        <TourJournalsSection />
        <TourCertificatesSection />
        <TourDocumentsSection />
        <ContactSection onNotify={notify} />
      </main>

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

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-fade-up fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-slate-950/92 px-4 py-2 font-mono text-xs text-white shadow-xl backdrop-blur-md dark:border-emerald-400/35 dark:bg-white/95 dark:text-slate-950">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
