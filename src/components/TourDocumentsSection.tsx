"use client";

import { useMemo, useState } from "react";
import { BookOpen, Expand, FileCheck2 } from "lucide-react";
import { portfolioData, type DocumentCategory } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";
import { Tilt3DCard } from "./Tilt3DCard";

type FilterTab = "All" | DocumentCategory;

const FILTER_TABS: FilterTab[] = ["All", "Learning Journal", "Survey & Permit"];

export function TourDocumentsSection() {
  const { tourDocuments } = portfolioData;
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredDocs = useMemo(() => {
    if (activeTab === "All") return tourDocuments;
    return tourDocuments.filter((doc) => doc.category === activeTab);
  }, [activeTab, tourDocuments]);

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      filteredDocs.map((doc) => ({
        src: doc.image,
        alt: doc.title,
        title: doc.title,
        subtitle: doc.subtitle,
        caption: doc.description,
        whiteBg: true,
      })),
    [filteredDocs]
  );

  const getCount = (tab: FilterTab) =>
    tab === "All"
      ? tourDocuments.length
      : tourDocuments.filter((d) => d.category === tab).length;

  return (
    <section
      id="documents"
      className="scroll-mt-20 border-t border-slate-900/10 py-20 sm:py-28 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            index="06"
            label="ADV103 Requirements"
            title="Learning Journal, Evaluation & Permit"
            description="Original HCDC Learning Journal cover and handwritten tour notes, Educational Tour evaluation form confirmation, and validated final examination permit."
            aside={
              <div
                role="tablist"
                aria-label="Filter tour documents"
                className="flex flex-wrap gap-2"
              >
                {FILTER_TABS.map((tab) => {
                  const selected = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTab(tab);
                        setLightboxIndex(null);
                      }}
                      className={`btn-nudge rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        selected
                          ? "border-sky-500 bg-gradient-to-r from-sky-600 to-indigo-600 text-white dark:border-sky-400 dark:from-sky-400 dark:to-indigo-400 dark:text-slate-950"
                          : "border-slate-900/14 bg-white/85 text-slate-600 hover:border-sky-500/45 hover:text-slate-950 dark:border-white/14 dark:bg-[#0f1628]/85 dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white"
                      }`}
                    >
                      {tab}{" "}
                      <span className="opacity-75">
                        ({String(getCount(tab)).padStart(2, "0")})
                      </span>
                    </button>
                  );
                })}
              </div>
            }
          />
        </RevealOnScroll>

        <RevealOnScroll delayMs={80}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc, idx) => {
              const isLandscape = doc.orientation === "landscape";
              const Icon = doc.category === "Learning Journal" ? BookOpen : FileCheck2;

              return (
                <div
                  key={doc.id}
                  className={
                    isLandscape && activeTab === "All" ? "md:col-span-2 lg:col-span-2" : ""
                  }
                >
                  <Tilt3DCard
                    maxTilt={4.5}
                    liftPx={6}
                    glowColor="rgba(56, 189, 248, 0.22)"
                    className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-sky-500/50 dark:border-white/12 dark:hover:border-sky-400/50"
                  >
                    <article className="group flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className={`bg-gallery-dots relative flex w-full items-center justify-center overflow-hidden border-b border-slate-900/10 bg-[#eaf0f8] p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-[#0b1120] ${
                          isLandscape ? "aspect-[16/9]" : "aspect-[4/5]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={doc.image}
                          alt={doc.title}
                          className="h-full w-full rounded-md border border-slate-900/10 bg-white object-contain shadow-md shadow-slate-900/12 transition-transform duration-500 ease-out group-hover:scale-[1.025] dark:border-white/15 dark:shadow-black/60"
                        />

                        <span className="absolute top-3 left-3 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase shadow-sm backdrop-blur-md dark:bg-slate-950/88 dark:text-sky-300">
                          {doc.tag}
                        </span>

                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 dark:bg-white/92 dark:text-slate-950">
                          <Expand className="h-3 w-3" />
                          Zoom
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-sky-600 uppercase dark:text-sky-400">
                            <Icon className="h-3 w-3" />
                            <span>{doc.subtitle}</span>
                          </div>
                          <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                            {doc.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                            {doc.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-900/8 pt-3.5 dark:border-white/8">
                          <span className="font-mono text-[10px] text-slate-400">
                            DOC. {String(idx + 1).padStart(2, "0")}
                          </span>
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="link-slide font-mono text-[11px] font-medium text-slate-700 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                          >
                            Zoom &amp; Download
                          </button>
                        </div>
                      </div>
                    </article>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="DOC."
      />
    </section>
  );
}
