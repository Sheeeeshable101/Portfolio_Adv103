"use client";

import { useState } from "react";
import { Calendar, Expand, MapPin } from "lucide-react";
import { portfolioData, type TourJournalEntry } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

interface LightboxState {
  items: LightboxItem[];
  index: number;
}

export function TourVisitsSection() {
  const { tourJournals } = portfolioData;
  const [selectedId, setSelectedId] = useState<string>("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const visibleVisits =
    selectedId === "all"
      ? tourJournals
      : tourJournals.filter((entry) => entry.id === selectedId);

  const openVisitLightbox = (entry: TourJournalEntry, startIndex: number) => {
    setLightbox({
      index: startIndex,
      items: entry.photos.map((p, i) => ({
        src: p.src,
        alt: p.alt,
        title: entry.title,
        subtitle: p.tag || `Photo ${i + 1}`,
        caption: p.caption,
      })),
    });
  };

  return (
    <section
      id="visits"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="04"
            label="tour_visits/"
            title="Company Visits"
            description="Field photographs, technical learnings, and personal reflections from Davao industry visits."
            aside={
              <div
                role="tablist"
                aria-label="Filter company visits"
                className="inline-flex flex-wrap rounded-lg border border-slate-900/10 bg-white p-1 dark:border-cyan-400/20 dark:bg-[#0b111d]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === "all"}
                  onClick={() => setSelectedId("all")}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    selectedId === "all"
                      ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-[#05080f]"
                      : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
                  }`}
                >
                  All ({tourJournals.length})
                </button>
                {tourJournals.map((entry) => {
                  const active = selectedId === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedId(entry.id)}
                      className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        active
                          ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-[#05080f]"
                          : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
                      }`}
                    >
                      {entry.title.replace(" Inc.", "")}
                    </button>
                  );
                })}
              </div>
            }
          />
        </RevealOnScroll>

        {/* Scalable Visit Log Panels */}
        <div className="space-y-8">
          {visibleVisits.map((entry, visitIdx) => {
            const learningGridCols =
              entry.learnings.length === 3
                ? "md:grid-cols-2 xl:grid-cols-3"
                : "md:grid-cols-2";

            return (
              <RevealOnScroll
                key={`${selectedId}-${entry.id}`}
                variant="sheet3d"
                delayMs={visitIdx * 70}
              >
                <article
                  id={entry.id}
                  className="animate-tab-3d tech-panel tech-brackets scroll-mt-20 overflow-hidden rounded-xl border border-slate-900/10 lg:scroll-mt-6 dark:border-cyan-400/20"
                >
                {/* Terminal Window Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 bg-[#e9eff7] px-5 py-2.5 font-mono text-[11px] dark:border-cyan-400/15 dark:bg-[#0e1626]">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                    <span className="font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                      {entry.id}_visit.log
                    </span>
                    <span className="text-[#4b5870] dark:text-[#8496b2]">
                      {"//"} VISIT_{String(visitIdx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#4b5870] dark:text-[#8496b2]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                      {entry.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                      {entry.location}
                    </span>
                  </div>
                </div>

                <div className="space-y-6 p-5 sm:p-7">
                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#0a101f] dark:text-[#edf4ff]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4b5870] sm:text-sm dark:text-[#8496b2]">
                      {entry.subtitle}
                    </p>
                  </div>

                  {/* 1. Unified 3-Photo Field Gallery */}
                  {entry.photos.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {entry.photos.map((photo, idx) => (
                        <figure key={photo.src} className="flex flex-col">
                          <button
                            type="button"
                            onClick={() => openVisitLightbox(entry, idx)}
                            className="card-lift group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-900/10 bg-[#e9eff7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-cyan-400/18 dark:bg-[#111a2b]"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              style={
                                photo.fit !== "contain" && photo.objectPosition
                                  ? { objectPosition: photo.objectPosition }
                                  : undefined
                              }
                              className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                                photo.fit === "contain"
                                  ? "object-contain p-2"
                                  : "object-cover"
                              }`}
                            />
                            <span className="absolute bottom-2 left-2 rounded border border-cyan-400/35 bg-[#05080f]/85 px-2 py-0.5 font-mono text-[9px] font-medium text-cyan-300 backdrop-blur-sm">
                              IMG_0{idx + 1}
                            </span>
                            <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded bg-cyan-500/95 px-2 py-1 font-mono text-[10px] font-semibold text-[#05080f] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                              <Expand className="h-3 w-3" />
                              Zoom
                            </span>
                          </button>
                          {photo.caption ? (
                            <figcaption className="mt-2 text-xs text-[#4b5870] dark:text-[#8496b2]">
                              {photo.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      ))}
                    </div>
                  )}

                  {/* 2. Overview & Personal Reflection */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                    <div className="rounded-xl border border-slate-900/8 bg-[#f3f6fb] p-5 md:col-span-5 dark:border-cyan-400/12 dark:bg-[#070c16]">
                      <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-cyan-700 uppercase dark:text-cyan-400">
                        &gt; overview
                      </div>

                      {entry.meta.length > 0 && (
                        <dl className="mt-3 divide-y divide-slate-900/8 border-t border-b border-slate-900/8 text-xs dark:divide-cyan-400/10 dark:border-cyan-400/10">
                          {entry.meta.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-baseline justify-between gap-3 py-2"
                            >
                              <dt className="font-mono text-[10px] text-[#4b5870] uppercase dark:text-[#8496b2]">
                                {item.label}
                              </dt>
                              <dd className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <p className="mt-3.5 text-sm leading-relaxed text-[#253045] dark:text-[#c9d6ea]">
                        {entry.overview}
                      </p>

                      {entry.focusTags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.focusTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-cyan-600/20 bg-cyan-500/8 px-2 py-0.5 font-mono text-[10px] text-cyan-800 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="relative overflow-hidden rounded-xl border border-slate-900/8 bg-[#f3f6fb] p-5 md:col-span-7 dark:border-cyan-400/12 dark:bg-[#070c16]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-cyan-600 dark:bg-cyan-400"
                      />
                      <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-cyan-700 uppercase dark:text-cyan-400">
                        &gt; personal_reflection
                      </div>
                      <div className="mt-3 space-y-3 text-sm leading-[1.78] text-[#253045] dark:text-[#c9d6ea]">
                        {entry.reflection.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 3. Key Technical Learnings */}
                  {entry.learnings.length > 0 && (
                    <div>
                      <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4b5870] uppercase dark:text-[#8496b2]">
                        &gt; key_learnings ({entry.learnings.length})
                      </div>
                      <div className={`grid grid-cols-1 gap-4 ${learningGridCols}`}>
                        {entry.learnings.map((topic) => (
                          <div
                            key={topic.number}
                            className="rounded-xl border border-slate-900/8 bg-[#f3f6fb] p-4 dark:border-cyan-400/12 dark:bg-[#070c16]"
                          >
                            <div className="font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-400">
                              MOD_{topic.number}
                            </div>
                            <h4 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                              {topic.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#4b5870] dark:text-[#8496b2]">
                              {topic.summary}
                            </p>
                            <ul className="mt-3 space-y-2 border-t border-slate-900/8 pt-3 text-xs leading-relaxed text-[#253045] sm:text-[13px] dark:border-cyan-400/10 dark:text-[#c9d6ea]">
                              {topic.points.map((point) => (
                                <li key={point.label} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-400" />
                                  <span>
                                    <strong className="font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                                      {point.label}:
                                    </strong>{" "}
                                    {point.detail}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={lightbox?.items ?? []}
        index={lightbox ? lightbox.index : null}
        onIndexChange={(nextIdx) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
        onClose={() => setLightbox(null)}
        labelPrefix="IMG"
      />
    </section>
  );
}
