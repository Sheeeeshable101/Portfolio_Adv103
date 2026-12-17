"use client";

import { useState } from "react";
import {
  BookOpen,
  Calendar,
  Camera,
  Expand,
  FileText,
  Lightbulb,
  MapPin,
} from "lucide-react";
import type { TourJournalEntry } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
import { RevealOnScroll } from "./RevealOnScroll";
import { Tilt3DCard } from "./Tilt3DCard";

interface CompanyVisitViewProps {
  entry: TourJournalEntry;
  prev: { href: string; label: string; caption?: string };
  next: { href: string; label: string; caption?: string };
}

export function CompanyVisitView({ entry, prev, next }: CompanyVisitViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = entry.photos.map((p, i) => ({
    src: p.src,
    alt: p.alt,
    title: entry.title,
    subtitle: p.tag || `Photo ${i + 1}`,
    caption: p.caption,
  }));

  const learningGridCols =
    entry.learnings.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          index={entry.index}
          crumb={entry.category}
          title={entry.title}
          description={entry.subtitle}
          aside={
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3 py-1.5 dark:border-white/10 dark:bg-[#11141b]">
                <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                {entry.date}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3 py-1.5 dark:border-white/10 dark:bg-[#11141b]">
                <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                {entry.location}
              </span>
            </div>
          }
        />

        {/* 1. Unified Photo Gallery (All 3 Photos Together) */}
        {entry.photos.length > 0 && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
                <Camera className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                Tour Photos
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {String(entry.photos.length).padStart(2, "0")} PHOTOS · CLICK TO ZOOM
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {entry.photos.map((photo, idx) => (
                <figure key={photo.src} className="flex flex-col">
                  <Tilt3DCard
                    maxTilt={3.5}
                    liftPx={4}
                    className="overflow-hidden rounded-2xl border border-slate-900/10 bg-[#f1f4f9] hover:border-sky-600/50 dark:border-white/10 dark:bg-[#11151e] dark:hover:border-sky-400/50"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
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
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:bg-white/90 dark:text-slate-950">
                          <Expand className="h-3 w-3" />
                          Zoom
                        </span>
                      </div>
                    </button>
                  </Tilt3DCard>
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
                      FIG. {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-right">{photo.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* 2. Overview & Personal Reflection (Balanced 2-Column Spread) */}
        <RevealOnScroll className="mt-12" delayMs={60}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Overview */}
            <div className="surface-card flex flex-col justify-between rounded-2xl border border-slate-900/10 p-6 sm:p-7 lg:col-span-5 dark:border-white/10">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-sky-600 uppercase dark:text-sky-400">
                  <FileText className="h-3.5 w-3.5" />
                  Overview
                </span>

                {entry.meta.length > 0 && (
                  <dl className="mt-4 divide-y divide-slate-900/8 rounded-xl border border-slate-900/8 bg-[#f8f9fb] text-xs dark:divide-white/8 dark:border-white/8 dark:bg-white/[0.03]">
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

                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                  {entry.overview}
                </p>
              </div>

              {entry.focusTags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-900/8 pt-4 dark:border-white/8">
                  {entry.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-900/10 bg-[#f8f9fb] px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Personal Reflection */}
            <div className="surface-card relative overflow-hidden rounded-2xl border border-slate-900/10 p-6 sm:p-7 lg:col-span-7 dark:border-white/10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-sky-600 dark:bg-sky-400"
              />
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-sky-600 uppercase dark:text-sky-400">
                <BookOpen className="h-3.5 w-3.5" />
                Personal Reflection
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                Key Takeaways
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
                {entry.reflection.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* 3. Key Learnings */}
        {entry.learnings.length > 0 && (
          <RevealOnScroll className="mt-12" delayMs={80}>
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
                <Lightbulb className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                Key Learnings
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {String(entry.learnings.length).padStart(2, "0")} TOPICS
              </span>
            </div>

            <div className={`grid grid-cols-1 gap-5 ${learningGridCols}`}>
              {entry.learnings.map((topic) => (
                <div
                  key={topic.number}
                  className="card-lift surface-card flex h-full flex-col rounded-2xl border border-slate-900/10 p-6 hover:border-sky-600/45 dark:border-white/10 dark:hover:border-sky-400/45"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-sky-600/10 px-2 py-0.5 font-mono text-xs font-bold text-sky-700 dark:bg-sky-400/12 dark:text-sky-300">
                      {topic.number}
                    </span>
                    <span className="ml-3 h-px flex-1 bg-slate-900/10 dark:bg-white/10" />
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {topic.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 border-t border-slate-900/8 pt-4 text-sm leading-relaxed text-slate-700 dark:border-white/8 dark:text-slate-300">
                    {topic.points.map((point) => (
                      <li key={point.label} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                        <span>
                          <strong className="font-semibold text-slate-950 dark:text-white">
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
          </RevealOnScroll>
        )}

        <PageNav prev={prev} next={next} />
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="FIG."
      />
    </section>
  );
}
