"use client";

import { createContext, useContext } from "react";

export interface PortfolioContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  openCommandPalette: () => void;
  navigateToSection: (sectionId: string, label?: string) => void;
  notify: (message: string) => void;
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within SiteShell");
  }
  return ctx;
}
