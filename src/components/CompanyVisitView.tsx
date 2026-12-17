"use client";

import { useState } from "react";
import { Calendar, Expand, MapPin } from "lucide-react";
import type { TourJournalEntry } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
import { RevealOnScroll } from "./RevealOnScroll";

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
          crumb={entry.category}
          title={entry.title}
          description={entry.subtitle}
          aside={
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5a5270] dark:text-[#a89ec0]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                {entry.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                {entry.location}
              </span>
            </div>
          }
        />

        {/* 1. Overview & Personal Reflection (Editorial Case-Study Spread) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="surface-card flex flex-col justify-between rounded-2xl border border-purple-950/10 p-6 sm:p-7 lg:col-span-5 dark:border-white/10">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                Overview
              </h2>

              {entry.meta.length > 0 && (
                <dl className="mt-4 divide-y divide-purple-950/8 border-t border-b border-purple-950/8 text-xs dark:divide-white/8 dark:border-white/8">
                  {entry.meta.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <dt className="text-[#5a5270] dark:text-[#a89ec0]">
                        {item.label}
                      </dt>
                      <dd className="text-right font-medium text-[#120d21] dark:text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#3a334d] sm:text-[15px] dark:text-[#d1c8e6]">
                {entry.overview}
              </p>
            </div>

            {entry.focusTags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-purple-950/8 pt-4 dark:border-white/8">
                {entry.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-purple-950/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#3a334d] dark:bg-white/[0.06] dark:text-[#d1c8e6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="surface-card relative overflow-hidden rounded-2xl border border-purple-950/10 p-6 sm:p-8 lg:col-span-7 dark:border-white/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-purple-600 dark:bg-purple-500"
            />
            <h2 className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
              Personal Reflection
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-[1.8] text-[#3a334d] sm:text-base dark:text-[#d1c8e6]">
              {entry.reflection.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Field Photographs */}
        {entry.photos.length > 0 && (
          <RevealOnScroll
            className="mt-14 border-t border-purple-950/10 pt-10 dark:border-white/10"
            delayMs={50}
          >
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] dark:text-white">
                Visit Photographs
              </h2>
              <span className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
                Click any photo to enlarge
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {entry.photos.map((photo, idx) => (
                <figure key={photo.src} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="card-lift group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-purple-950/10 bg-[#efebf9] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-white/10 dark:bg-[#171128]"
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
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#0b0714]/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>
                  {photo.caption ? (
                    <figcaption className="mt-2.5 text-xs text-[#5a5270] dark:text-[#a89ec0]">
                      {photo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </RevealOnScroll>
        )}

        {/* 3. Key Learnings */}
        {entry.learnings.length > 0 && (
          <RevealOnScroll
            className="mt-14 border-t border-purple-950/10 pt-10 dark:border-white/10"
            delayMs={70}
          >
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] dark:text-white">
                Key Learnings
              </h2>
              <span className="font-mono text-xs text-[#5a5270] dark:text-[#a89ec0]">
                {entry.learnings.length} Topics
              </span>
            </div>

            <div className={`grid grid-cols-1 gap-6 ${learningGridCols}`}>
              {entry.learnings.map((topic) => (
                <div
                  key={topic.number}
                  className="surface-card flex h-full flex-col rounded-2xl border border-purple-950/10 p-6 dark:border-white/10"
                >
                  <span className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">
                    {topic.number}
                  </span>

                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold tracking-tight text-[#120d21] dark:text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
                    {topic.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 border-t border-purple-950/8 pt-4 text-sm leading-relaxed text-[#3a334d] dark:border-white/8 dark:text-[#d1c8e6]">
                    {topic.points.map((point) => (
                      <li key={point.label} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600 dark:bg-purple-400" />
                        <span>
                          <strong className="font-semibold text-[#120d21] dark:text-white">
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
        labelPrefix="PHOTO"
      />
    </section>
  );
}
