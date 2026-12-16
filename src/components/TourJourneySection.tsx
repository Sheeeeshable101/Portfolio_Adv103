"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Award,
  Building2,
  Compass,
  MapPin,
  Server,
} from "lucide-react";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";
import { Tilt3DCard } from "./Tilt3DCard";

interface JourneyStop {
  id: string;
  step: string;
  label: string;
  title: string;
  district: string;
  summary: string;
  highlights: string[];
  image: string;
  href: string;
  ctaLabel: string;
  accent: "sky" | "indigo" | "emerald";
  icon: typeof Building2;
}

const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "stop-jairosoft",
    step: "01",
    label: "Software & AI R&D",
    title: "Jairosoft Inc.",
    district: "Buhangin, Davao City",
    summary:
      "Explored how an R&D-driven software company combines visual full-stack development on Bubble with structured flowchart-driven Claude AI workflows—while emphasizing persistence and communication.",
    highlights: [
      "Full-stack visual web development with Bubble",
      "AI as a productivity assistant using Claude + flowcharts",
      "Developer mindset: persistence & strong communication",
    ],
    image: "/jairosoft/photo-2.jpg",
    href: "#jairosoft",
    ctaLabel: "Read Jairosoft Journal",
    accent: "sky",
    icon: Building2,
  },
  {
    id: "stop-pldt",
    step: "02",
    label: "Enterprise Infrastructure",
    title: "PLDT VITRO Inc. & Innolab",
    district: "Poblacion District, Davao City",
    summary:
      "Stepped behind the scenes of carrier-grade enterprise data center operations: 45 cm raised-floor power separation, redundant UPS conditioning, DX cooling, gas fire suppression, and 7 physical security layers.",
    highlights: [
      "45 cm under-floor power vs. overhead data to prevent EMI",
      "Primary & secondary UPS + rectifier/inverter power conditioning",
      "Cross-zone gas fire suppression & 7 physical security layers",
    ],
    image: "/pldt/photo-1.jpg",
    href: "#pldt",
    ctaLabel: "Read PLDT Journal",
    accent: "sky",
    icon: Server,
  },
  {
    id: "stop-cert",
    step: "03",
    label: "Completion & Compliance",
    title: "Certificate, Survey & Permit",
    district: "Davao City, Philippines",
    summary:
      "Completed all educational tour deliverables—earning the official Certificate of Completion, recording handwritten journal reflections, submitting the HCDC evaluation survey, and securing the validated exam permit.",
    highlights: [
      "Official Certificate of Completion archived in full resolution",
      "HCDC Learning Journal scans & Evaluation Survey proof",
      "Validated Final Examination Permit Slip (BSIT/3)",
    ],
    image: "/certificates/educational-tour-certificate.jpg",
    href: "#certificates",
    ctaLabel: "Inspect Certificate",
    accent: "emerald",
    icon: Award,
  },
];

export function TourJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = JOURNEY_STOPS[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <section
      id="journey"
      className="scroll-mt-20 border-t border-slate-900/10 py-20 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            index="02"
            label="Interactive Itinerary"
            title="Davao Educational Tour Route"
            description="Select any waypoint along our industry tour to preview highlights and jump directly to that stop's documentation."
            aside={
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300">
                <Compass className="h-3.5 w-3.5" />
                3 Interactive Waypoints
              </span>
            }
          />
        </RevealOnScroll>

        {/* Interactive Waypoint Track */}
        <RevealOnScroll delayMs={60}>
          <div className="relative mb-8">
            {/* Connecting glowing route bar (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 right-12 left-12 hidden h-[2px] bg-slate-900/10 lg:block dark:bg-white/10"
            >
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 transition-all duration-500 ease-out"
                style={{ width: `${(activeIndex / (JOURNEY_STOPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {JOURNEY_STOPS.map((stop, idx) => {
                const Icon = stop.icon;
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`btn-nudge relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-sky-500/60 bg-white shadow-lg shadow-sky-500/10 dark:border-sky-400/60 dark:bg-[#11192b]"
                        : "border-slate-900/10 bg-white/75 hover:border-sky-500/35 dark:border-white/10 dark:bg-[#0d1220]/75 dark:hover:border-sky-400/35"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? "border-sky-500 bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/30 dark:border-sky-400"
                            : isPassed
                              ? "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                              : "border-slate-900/10 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400">
                        STOP {stop.step}
                      </span>
                    </div>

                    <div className="mt-3 font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-slate-950 dark:text-white">
                      {stop.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {stop.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Active Waypoint Spotlight Panel */}
        <RevealOnScroll delayMs={100}>
          <Tilt3DCard
            maxTilt={2.6}
            liftPx={4}
            glowColor="rgba(56, 189, 248, 0.22)"
            className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 dark:border-white/12"
          >
            <div
              key={current.id}
              className="animate-fade-up grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Visual Preview */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-900/10 bg-slate-950 lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0 dark:border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.title}
                  className={`h-full w-full ${
                    current.id === "stop-cert"
                      ? "bg-[#0d111c] object-contain p-5"
                      : "object-cover object-[center_40%]"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-sky-300 uppercase backdrop-blur-md">
                    <MapPin className="h-3 w-3" />
                    {current.district}
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-950">
                    WAYPOINT {current.step} / 03
                  </span>
                </div>
              </div>

              {/* Waypoint Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    {current.label}
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    {current.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-900/10 pt-5 text-sm text-slate-700 dark:border-white/10 dark:text-slate-300">
                    {current.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                  <div className="flex items-center gap-1.5">
                    {JOURNEY_STOPS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Jump to waypoint ${s.step}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-7 bg-gradient-to-r from-sky-500 to-indigo-500"
                            : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>

                  <a
                    href={current.href}
                    className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-sky-500 hover:to-indigo-500 dark:from-sky-400 dark:to-indigo-400 dark:text-slate-950"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
