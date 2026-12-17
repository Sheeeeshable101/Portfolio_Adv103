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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="04"
            label="Educational Tour"
            title="Company Visits"
            description="Field photographs, key technical takeaways, and reflections from Davao industry visits."
            aside={
              <div
                role="tablist"
                aria-label="Filter company visits"
                className="inline-flex flex-wrap rounded-lg border border-slate-900/10 bg-white p-1 dark:border-white/10 dark:bg-[#0f131a]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === "all"}
                  onClick={() => setSelectedId("all")}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    selectedId === "all"
                      ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-[#090b0f]"
                      : "text-[#57606a] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:text-[#f0f6fc]"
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
                          ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-[#090b0f]"
                          : "text-[#57606a] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:text-[#f0f6fc]"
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

        {/* Scalable Visit Stack */}
        <div className="space-y-14">
          {visibleVisits.map((entry, visitIdx) => {
            const learningGridCols =
              entry.learnings.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

            return (
              <article
                key={entry.id}
                id={entry.id}
                className="scroll-mt-20 space-y-6 rounded-2xl border border-slate-900/10 bg-white/70 p-5 sm:p-7 dark:border-white/[0.08] dark:bg-[#0f131a]/80"
              >
                {/* Visit Header Bar */}
                <div className="flex flex-col gap-3 border-b border-slate-900/8 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-white/[0.08]">
                  <div>
                    <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
                      VISIT_{String(visitIdx + 1).padStart(2, "0")} {"//"} {entry.category}
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#0d1117] dark:text-[#f0f6fc]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#57606a] sm:text-sm dark:text-[#8b949e]">
                      {entry.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#57606a] dark:text-[#8b949e]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      {entry.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      {entry.location}
                    </span>
                  </div>
                </div>

                {/* 1. Unified 3-Photo Field Gallery */}
                {entry.photos.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {entry.photos.map((photo, idx) => (
                      <figure key={photo.src} className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => openVisitLightbox(entry, idx)}
                          className="card-lift group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-900/10 bg-[#eef2f6] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/[0.08] dark:bg-[#151b24]"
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
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#090b0f]/85 px-2 py-1 font-mono text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            <Expand className="h-3 w-3" />
                            Zoom
                          </span>
                        </button>
                        {photo.caption ? (
                          <figcaption className="mt-2 text-xs text-[#57606a] dark:text-[#8b949e]">
                            {photo.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                )}

                {/* 2. Overview & Personal Reflection */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="rounded-xl border border-slate-900/8 bg-[#f6f8fa] p-5 lg:col-span-5 dark:border-white/[0.06] dark:bg-[#090b0f]">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
                      Overview
                    </div>

                    {entry.meta.length > 0 && (
                      <dl className="mt-3 divide-y divide-slate-900/8 border-t border-b border-slate-900/8 text-xs dark:divide-white/[0.06] dark:border-white/[0.06]">
                        {entry.meta.map((item) => (
                          <div
                            key={item.label}
                            className="flex items-baseline justify-between gap-3 py-2"
                          >
                            <dt className="text-[#57606a] dark:text-[#8b949e]">
                              {item.label}
                            </dt>
                            <dd className="text-right font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <p className="mt-3.5 text-sm leading-relaxed text-[#24292f] dark:text-[#c9d1d9]">
                      {entry.overview}
                    </p>

                    {entry.focusTags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.focusTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-900/8 bg-white px-2 py-0.5 font-mono text-[10px] text-[#57606a] dark:border-white/[0.08] dark:bg-[#0f131a] dark:text-[#8b949e]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-slate-900/8 bg-[#f6f8fa] p-5 lg:col-span-7 dark:border-white/[0.06] dark:bg-[#090b0f]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-emerald-600 dark:bg-emerald-400"
                    />
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
                      Personal Reflection
                    </div>
                    <div className="mt-3 space-y-3 text-sm leading-[1.78] text-[#24292f] dark:text-[#c9d1d9]">
                      {entry.reflection.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. Key Technical Learnings */}
                {entry.learnings.length > 0 && (
                  <div>
                    <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#57606a] uppercase dark:text-[#8b949e]">
                      Key Learnings ({entry.learnings.length})
                    </div>
                    <div className={`grid grid-cols-1 gap-4 ${learningGridCols}`}>
                      {entry.learnings.map((topic) => (
                        <div
                          key={topic.number}
                          className="rounded-xl border border-slate-900/8 bg-[#f6f8fa] p-4 dark:border-white/[0.06] dark:bg-[#090b0f]"
                        >
                          <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            <span>{topic.number}</span>
                          </div>
                          <h4 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#0d1117] dark:text-[#f0f6fc]">
                            {topic.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#57606a] dark:text-[#8b949e]">
                            {topic.summary}
                          </p>
                          <ul className="mt-3 space-y-2 border-t border-slate-900/8 pt-3 text-xs leading-relaxed text-[#24292f] sm:text-[13px] dark:border-white/[0.06] dark:text-[#c9d1d9]">
                            {topic.points.map((point) => (
                              <li key={point.label} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                                <span>
                                  <strong className="font-semibold text-[#0d1117] dark:text-[#f0f6fc]">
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
              </article>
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
        labelPrefix="PHOTO"
      />
    </section>
  );
}
