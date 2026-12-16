"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  Expand,
  FileText,
  Lightbulb,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";
import { Tilt3DCard } from "./Tilt3DCard";

interface LightboxState {
  items: LightboxItem[];
  index: number;
}

export function TourJournalsSection() {
  const { tourJournals } = portfolioData;
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openPhotoLightbox = (entryTitle: string, photos: typeof tourJournals[number]["photos"], startIndex: number) => {
    setLightbox({
      index: startIndex,
      items: photos.map((p, i) => ({
        src: p.src,
        alt: p.alt,
        title: entryTitle,
        subtitle: p.tag || `Photo ${i + 1}`,
        caption: p.caption,
      })),
    });
  };

  return (
    <div id="journals">
      {tourJournals.map((entry) => {
        const leadPhoto = entry.photos[0] ?? null;
        const secondaryPhotos = entry.photos.slice(1);
        const learningGridCols =
          entry.learnings.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2";

        return (
          <section
            key={entry.id}
            id={entry.id}
            className="scroll-mt-20 border-t border-slate-900/10 py-20 sm:py-28 dark:border-white/10"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealOnScroll>
                <SectionHeader
                  index={entry.index}
                  label={entry.category}
                  title={entry.title}
                  description={entry.subtitle}
                  aside={
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/85 px-3 py-1.5 backdrop-blur-sm dark:border-white/12 dark:bg-[#0f1628]/85">
                        <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                        {entry.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/85 px-3 py-1.5 backdrop-blur-sm dark:border-white/12 dark:bg-[#0f1628]/85">
                        <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {entry.location}
                      </span>
                    </div>
                  }
                />
              </RevealOnScroll>

              {/* Row 1: Lead Feature Photograph + Company Overview */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                {leadPhoto && (
                  <RevealOnScroll className="flex flex-col lg:col-span-7" delayMs={60}>
                    <figure className="flex h-full flex-col">
                      <Tilt3DCard
                        maxTilt={4}
                        liftPx={6}
                        glowColor="rgba(56, 189, 248, 0.24)"
                        className="flex-1 overflow-hidden rounded-2xl border border-slate-900/12 bg-slate-900 hover:border-sky-500/50 dark:border-white/12 dark:hover:border-sky-400/50"
                      >
                        <button
                          type="button"
                          onClick={() => openPhotoLightbox(entry.title, entry.photos, 0)}
                          className="group relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          <div className="relative aspect-[16/11] h-full w-full overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={leadPhoto.src}
                              alt={leadPhoto.alt}
                              style={
                                leadPhoto.objectPosition
                                  ? { objectPosition: leadPhoto.objectPosition }
                                  : undefined
                              }
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                            />
                            <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:opacity-100 dark:bg-slate-950/88 dark:text-sky-300">
                              <Expand className="h-3 w-3" />
                              Zoom &amp; View
                            </span>
                          </div>
                        </button>
                      </Tilt3DCard>
                      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
                          FIG. 01
                        </span>
                        <span className="text-right">{leadPhoto.caption}</span>
                      </figcaption>
                    </figure>
                  </RevealOnScroll>
                )}

                {/* Overview Card */}
                <RevealOnScroll className="flex lg:col-span-5" delayMs={120}>
                  <div className="card-lift surface-glass flex w-full flex-col justify-between rounded-2xl border border-slate-900/12 p-6 hover:border-sky-500/40 sm:p-8 dark:border-white/12 dark:hover:border-sky-400/40">
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-slate-900/10 pb-3.5 dark:border-white/10">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-sky-600 uppercase dark:text-sky-400">
                          <FileText className="h-3.5 w-3.5" />
                          Overview
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {entry.id.toUpperCase()}.MD
                        </span>
                      </div>

                      {entry.meta.length > 0 && (
                        <dl className="mb-5 divide-y divide-slate-900/8 rounded-xl border border-slate-900/10 bg-slate-50/85 text-xs dark:divide-white/8 dark:border-white/10 dark:bg-white/[0.03]">
                          {entry.meta.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-baseline justify-between gap-3 px-3.5 py-2.5"
                            >
                              <dt className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                                {item.label}
                              </dt>
                              <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <p className="text-sm leading-[1.8] text-slate-700 sm:text-[15px] dark:text-slate-300">
                        {entry.overview}
                      </p>
                    </div>

                    {entry.focusTags.length > 0 && (
                      <div className="mt-6 border-t border-slate-900/10 pt-4 dark:border-white/10">
                        <div className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                          Core Focus Areas
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {entry.focusTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-sky-500/20 bg-sky-500/[0.07] px-2.5 py-1 font-mono text-[10px] font-medium text-sky-800 transition-colors hover:border-sky-500/50 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-200 dark:hover:border-sky-400/50"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </RevealOnScroll>
              </div>

              {/* Row 2: Key Learnings & Observations */}
              {entry.learnings.length > 0 && (
                <RevealOnScroll className="mt-10" delayMs={80}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
                      <Lightbulb className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      Key Learnings &amp; Observations
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {String(entry.learnings.length).padStart(2, "0")} MODULES
                    </span>
                  </div>

                  <div className={`grid grid-cols-1 gap-5 ${learningGridCols}`}>
                    {entry.learnings.map((topic) => (
                      <Tilt3DCard
                        key={topic.number}
                        maxTilt={4}
                        liftPx={5}
                        glowColor="rgba(99, 102, 241, 0.22)"
                        className="surface-glass rounded-2xl border border-slate-900/12 hover:border-sky-500/45 dark:border-white/12 dark:hover:border-sky-400/45"
                      >
                        <article className="group flex h-full flex-col p-6">
                          <div className="mb-3 flex items-center justify-between">
                            <span className="rounded-md bg-gradient-to-r from-sky-500/15 to-indigo-500/15 px-2 py-0.5 font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                              {topic.number}
                            </span>
                            <span className="ml-3 h-px flex-1 bg-slate-900/10 transition-colors group-hover:bg-sky-500/40 dark:bg-white/10 dark:group-hover:bg-sky-400/40" />
                          </div>

                          <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                            {topic.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-[13px] dark:text-slate-400">
                            {topic.summary}
                          </p>

                          <ul className="mt-4 space-y-3 border-t border-slate-900/8 pt-4 text-sm leading-relaxed text-slate-700 dark:border-white/8 dark:text-slate-300">
                            {topic.points.map((point) => (
                              <li key={point.label} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
                                <span>
                                  <strong className="font-semibold text-slate-950 dark:text-white">
                                    {point.label}:
                                  </strong>{" "}
                                  {point.detail}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      </Tilt3DCard>
                    ))}
                  </div>
                </RevealOnScroll>
              )}

              {/* Row 3: Personal Reflection Spread */}
              {entry.reflection.length > 0 && (
                <RevealOnScroll className="mt-8" delayMs={100}>
                  <div className="card-lift surface-glass relative overflow-hidden rounded-2xl border border-slate-900/12 p-6 hover:border-emerald-500/45 sm:p-8 lg:p-10 dark:border-white/12 dark:hover:border-emerald-400/45">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-500"
                    />
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-4">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-emerald-600 uppercase dark:text-emerald-400">
                          <BookOpen className="h-3.5 w-3.5" />
                          Personal Reflection
                        </span>
                        <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                          Takeaways from {entry.title}
                        </h3>
                        <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {entry.date} · {entry.location}
                        </p>
                      </div>

                      <div className="space-y-4 border-l border-slate-900/10 pl-5 text-sm leading-[1.85] text-slate-700 sm:text-base lg:col-span-8 dark:border-white/10 dark:text-slate-300">
                        {entry.reflection.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              )}

              {/* Row 4: Secondary Photo Spread */}
              {secondaryPhotos.length > 0 && (
                <RevealOnScroll className="mt-8" delayMs={100}>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {secondaryPhotos.map((photo, offsetIdx) => {
                      const actualIndex = offsetIdx + 1;
                      const figLabel = `FIG. ${String(actualIndex + 1).padStart(2, "0")}`;

                      return (
                        <figure key={photo.src}>
                          <Tilt3DCard
                            maxTilt={4.5}
                            liftPx={6}
                            glowColor="rgba(56, 189, 248, 0.24)"
                            className="overflow-hidden rounded-2xl border border-slate-900/12 bg-slate-900 hover:border-sky-500/50 dark:border-white/12 dark:hover:border-sky-400/50"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                openPhotoLightbox(entry.title, entry.photos, actualIndex)
                              }
                              className="group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf0f8] dark:bg-[#0b1120]">
                                {photo.fit === "contain" ? (
                                  <>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={photo.src}
                                      alt=""
                                      aria-hidden="true"
                                      className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl dark:opacity-35"
                                    />
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={photo.src}
                                      alt={photo.alt}
                                      className="relative z-10 h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                    />
                                  </>
                                ) : (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    style={
                                      photo.objectPosition
                                        ? { objectPosition: photo.objectPosition }
                                        : undefined
                                    }
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                                  />
                                )}
                                <span className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase opacity-0 shadow-md backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 dark:bg-slate-950/88 dark:text-sky-300">
                                  <Expand className="h-3 w-3" />
                                  Zoom &amp; View
                                </span>
                              </div>
                            </button>
                          </Tilt3DCard>
                          <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
                              {figLabel}
                            </span>
                            <span className="text-right">{photo.caption}</span>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </RevealOnScroll>
              )}
            </div>
          </section>
        );
      })}

      {/* Upgraded Lightbox with Zoom, Filmstrip & Download */}
      <LightboxModal
        items={lightbox?.items ?? []}
        index={lightbox ? lightbox.index : null}
        onIndexChange={(nextIdx) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
        onClose={() => setLightbox(null)}
        labelPrefix="FIG."
      />
    </div>
  );
}
