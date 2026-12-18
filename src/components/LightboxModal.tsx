"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  caption?: string;
  whiteBg?: boolean;
}

interface LightboxModalProps {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (nextIndex: number) => void;
  onClose: () => void;
  labelPrefix?: string;
}

export function LightboxModal({
  items,
  index,
  onIndexChange,
  onClose,
  labelPrefix = "ITEM",
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = index !== null && items[index] !== undefined;
  const activeItem = isOpen ? items[index] : null;

  const showPrev = useCallback(() => {
    if (index === null || items.length <= 1) return;
    setZoomed(false);
    onIndexChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onIndexChange]);

  const showNext = useCallback(() => {
    if (index === null || items.length <= 1) return;
    setZoomed(false);
    onIndexChange((index + 1) % items.length);
  }, [index, items.length, onIndexChange]);

  const handleClose = useCallback(() => {
    setZoomed(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "+" || e.key === "=") setZoomed(true);
      else if (e.key === "-") setZoomed(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, showPrev, showNext]);

  if (!isOpen || !activeItem || index === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title || activeItem.alt}
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[#05080f]/92 p-3 backdrop-blur-lg sm:p-5"
      onClick={handleClose}
    >
      <div
        className="animate-modal-3d relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#0b111d] text-[#edf4ff] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-400/15 bg-[#05080f] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="truncate font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-white sm:text-base">
              {activeItem.title || activeItem.alt}
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              {activeItem.subtitle ? `${activeItem.subtitle} · ` : ""}
              {labelPrefix} {String(index + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white hover:border-cyan-400 hover:bg-cyan-400/20"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">1.0x</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">1.75x</span>
                </>
              )}
            </button>

            <a
              href={activeItem.src}
              download
              aria-label="Download original file"
              className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 hover:border-emerald-400/50 hover:bg-emerald-400/15 hover:text-emerald-300"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close viewer"
              className="btn-nudge inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:border-white/40 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewport Canvas */}
        <div
          className={`relative flex flex-1 items-center justify-center bg-[#05080f] p-3 ${
            zoomed ? "overflow-auto" : "overflow-hidden"
          }`}
          style={{ minHeight: "340px", maxHeight: "66vh" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            onClick={() => setZoomed((z) => !z)}
            style={{
              transform: zoomed ? "scale(1.75)" : "scale(1)",
              transformOrigin: "center center",
            }}
            className={`max-h-[62vh] w-auto max-w-full rounded-lg object-contain transition-transform duration-300 ease-out ${
              activeItem.whiteBg ? "bg-white" : ""
            } ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous item"
                className="btn-nudge absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0b111d]/85 text-white backdrop-blur-md hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#05080f]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next item"
                className="btn-nudge absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0b111d]/85 text-white backdrop-blur-md hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#05080f]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Thumbnail Filmstrip */}
        <div className="border-t border-cyan-400/15 bg-[#05080f] px-4 py-3 sm:px-5">
          {activeItem.caption ? (
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {activeItem.caption}
            </p>
          ) : null}

          {items.length > 1 && (
            <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
              {items.map((thumb, idx) => {
                const isActive = idx === index;
                return (
                  <button
                    key={`${thumb.src}-${idx}`}
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      onIndexChange(idx);
                    }}
                    aria-label={`View ${thumb.title || `item ${idx + 1}`}`}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      isActive
                        ? "border-cyan-400 ring-2 ring-cyan-400/40"
                        : "border-white/10 opacity-55 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumb.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
