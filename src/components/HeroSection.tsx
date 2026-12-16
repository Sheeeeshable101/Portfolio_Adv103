"use client";

import { useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Camera,
  MapPin,
  Printer,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

interface HeroSectionProps {
  onOpenPrintCv: () => void;
}

export function HeroSection({ onOpenPrintCv }: HeroSectionProps) {
  const { personal, tourJournals, tourCertificates } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 20, active: false });

  const jairosoft = tourJournals.find((j) => j.id === "jairosoft");
  const pldt = tourJournals.find((j) => j.id === "pldt");
  const primaryCert = tourCertificates[0];
  const totalPhotos = tourJournals.reduce((sum, item) => sum + item.photos.length, 0);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const quickStats = [
    {
      value: String(tourJournals.length).padStart(2, "0"),
      label: "Companies Visited",
      accent: "from-sky-500 to-cyan-400",
    },
    {
      value: String(totalPhotos).padStart(2, "0"),
      label: "Tour Photographs",
      accent: "from-indigo-500 to-sky-400",
    },
    {
      value: String(tourCertificates.length).padStart(2, "0"),
      label: "Verified Certificate",
      accent: "from-emerald-500 to-teal-400",
    },
    {
      value: String(portfolioData.tourDocuments.length).padStart(2, "0"),
      label: "Journal & Proof Docs",
      accent: "from-sky-500 to-indigo-400",
    },
  ];

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden border-b border-slate-900/10 pt-28 pb-16 sm:pt-36 sm:pb-24 dark:border-white/10"
    >
      {/* Architectural Grid + Cursor Interactive Spotlight */}
      <div
        aria-hidden="true"
        className="bg-swiss-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_32%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0.75,
          background: `radial-gradient(760px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.16), transparent 58%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Bar */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-5 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-white/85 px-3.5 py-1 text-slate-800 shadow-sm backdrop-blur-md dark:border-sky-400/25 dark:bg-[#0f1628]/85 dark:text-slate-200">
              <span className="animate-pulse-soft h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>{personal.role}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              {personal.shortLocation}
            </span>
          </div>
        </div>

        {/* Display Masthead */}
        <div className="animate-fade-up mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-sky-600 uppercase dark:text-sky-400">
              <span className="h-px w-6 bg-gradient-to-r from-sky-500 to-indigo-500" />
              <span>Holy Cross of Davao College · BSIT · ADV103</span>
            </div>
            <h1 className="text-studio-gradient font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl lg:leading-[1.04]">
              {personal.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
              {personal.subheadline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#journey"
                className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:from-sky-500 hover:to-indigo-500 dark:from-sky-400 dark:to-indigo-400 dark:text-slate-950"
              >
                <span>Explore Tour</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#certificates"
                className="btn-nudge group inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-white/90 px-4 py-2.5 font-mono text-xs font-medium text-slate-800 hover:border-sky-500/55 hover:text-sky-700 dark:border-white/15 dark:bg-[#0f1628]/85 dark:text-slate-200 dark:hover:border-sky-400/55 dark:hover:text-sky-300"
              >
                <Award className="h-3.5 w-3.5 text-sky-600 transition-transform duration-200 group-hover:scale-110 dark:text-sky-400" />
                <span>Certificate</span>
              </a>

              <a
                href="#documents"
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white/80 px-4 py-2.5 font-mono text-xs font-medium text-slate-700 hover:border-indigo-500/50 hover:text-indigo-700 dark:border-white/15 dark:bg-[#0f1628]/80 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
              >
                <span>Journal &amp; Permit</span>
              </a>

              <button
                type="button"
                onClick={onOpenPrintCv}
                className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-2.5 font-mono text-xs font-medium text-slate-600 hover:border-slate-900/12 hover:bg-white/80 hover:text-slate-950 dark:text-slate-400 dark:hover:border-white/15 dark:hover:bg-white/5 dark:hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>CV PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Metric Luminous Glass Strip */}
        <div
          className="animate-fade-up mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4"
          style={{ animationDelay: "70ms" }}
        >
          {quickStats.map((stat) => (
            <Tilt3DCard
              key={stat.label}
              maxTilt={5.5}
              liftPx={5}
              className="surface-glass overflow-hidden rounded-2xl border border-slate-900/10 px-4 py-4 hover:border-sky-500/45 dark:border-white/10 dark:hover:border-sky-400/45"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${stat.accent} opacity-75`}
              />
              <div style={{ transform: "translateZ(14px)" }}>
                <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* 3 Instant Showcase Preview Cards */}
        <div
          className="animate-fade-up mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
          style={{ animationDelay: "130ms" }}
        >
          {jairosoft && (
            <Tilt3DCard
              maxTilt={6}
              liftPx={7}
              glowColor="rgba(56, 189, 248, 0.25)"
              className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-sky-500/55 dark:border-white/12 dark:hover:border-sky-400/55"
            >
              <a href="#jairosoft" className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-900/10 bg-slate-900 dark:border-white/10">
                  {jairosoft.photos[0] && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={jairosoft.photos[0].src}
                      alt={jairosoft.photos[0].alt}
                      style={{
                        objectPosition:
                          jairosoft.photos[0].objectPosition || "center 40%",
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                  <span
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute top-3 left-3 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase backdrop-blur-md dark:bg-slate-950/85 dark:text-sky-300"
                  >
                    01 · Visit
                  </span>
                </div>
                <div
                  style={{ transform: "translateZ(14px)" }}
                  className="flex flex-1 items-end justify-between gap-3 p-5"
                >
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                      {jairosoft.title}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <Camera className="h-3 w-3 text-sky-600 dark:text-sky-400" />
                      <span>{jairosoft.photos.length} Photos · Reflection</span>
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/12 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-sky-500 group-hover:bg-sky-500 group-hover:text-white dark:border-white/15 dark:text-slate-400 dark:group-hover:border-sky-400 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          )}

          {pldt && (
            <Tilt3DCard
              maxTilt={6}
              liftPx={7}
              glowColor="rgba(99, 102, 241, 0.25)"
              className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-indigo-500/55 dark:border-white/12 dark:hover:border-indigo-400/55"
            >
              <a href="#pldt" className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-900/10 bg-slate-900 dark:border-white/10">
                  {pldt.photos[0] && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={pldt.photos[0].src}
                      alt={pldt.photos[0].alt}
                      style={{
                        objectPosition: pldt.photos[0].objectPosition || "center 40%",
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                  <span
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute top-3 left-3 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase backdrop-blur-md dark:bg-slate-950/85 dark:text-indigo-300"
                  >
                    02 · Visit
                  </span>
                </div>
                <div
                  style={{ transform: "translateZ(14px)" }}
                  className="flex flex-1 items-end justify-between gap-3 p-5"
                >
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {pldt.title}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <Camera className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                      <span>{pldt.photos.length} Photos · Reflection</span>
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/12 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-indigo-500 group-hover:bg-indigo-500 group-hover:text-white dark:border-white/15 dark:text-slate-400 dark:group-hover:border-indigo-400 dark:group-hover:bg-indigo-400 dark:group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          )}

          {primaryCert && (
            <Tilt3DCard
              maxTilt={6}
              liftPx={7}
              glowColor="rgba(16, 185, 129, 0.25)"
              className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-emerald-500/55 dark:border-white/12 dark:hover:border-emerald-400/55"
            >
              <a href="#certificates" className="group flex h-full flex-col">
                <div className="bg-gallery-dots relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-slate-900/10 bg-[#eaf0f8] p-3 dark:border-white/10 dark:bg-[#0b1120]">
                  {primaryCert.image && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={primaryCert.image}
                      alt={primaryCert.title}
                      className="h-full w-full rounded border border-slate-900/10 object-contain shadow-md transition-transform duration-700 ease-out group-hover:scale-[1.035] dark:border-white/15"
                    />
                  )}
                  <span
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute top-3 left-3 rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase dark:bg-emerald-400 dark:text-slate-950"
                  >
                    03 · Verified
                  </span>
                </div>
                <div
                  style={{ transform: "translateZ(14px)" }}
                  className="flex flex-1 items-end justify-between gap-3 p-5"
                >
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      Completion Certificate
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <Award className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      <span>{primaryCert.date} · Davao</span>
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/12 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-white dark:border-white/15 dark:text-slate-400 dark:group-hover:border-emerald-400 dark:group-hover:bg-emerald-400 dark:group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          )}
        </div>
      </div>
    </section>
  );
}
