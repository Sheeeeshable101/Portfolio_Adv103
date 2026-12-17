"use client";

import { useMemo, useState } from "react";
import { BookOpen, Download, Expand, FileCheck2 } from "lucide-react";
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
      className="scroll-mt-20 border-t border-slate-900/10 py-18 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            index="05"
            label="ADV103 Requirements"
            title="Journal, Evaluation & Permit"
            description="HCDC Learning Journal scans, evaluation survey confirmation, and validated exam permit."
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
                          ? "border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950"
                          : "border-slate-900/12 bg-white text-slate-600 hover:border-sky-600/50 hover:text-slate-950 dark:border-white/12 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white"
                      }`}
                    >
                      {tab}{" "}
                      <span className="opacity-70">
                        ({String(getCount(tab)).padStart(2, "0")})
                      </span>
                    </button>
                  );
                })}
              </div>
            }
          />
        </RevealOnScroll>

        <RevealOnScroll delayMs={60}>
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
                    maxTilt={3.5}
                    liftPx={5}
                    className="surface-card overflow-hidden rounded-2xl border border-slate-900/10 hover:border-sky-600/45 dark:border-white/10 dark:hover:border-sky-400/45"
                  >
                    <article className="group flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className={`bg-gallery-dots relative flex w-full items-center justify-center overflow-hidden border-b border-slate-900/10 bg-[#f1f4f9] p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-[#11151e] ${
                          isLandscape ? "aspect-[16/9]" : "aspect-[4/5]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={doc.image}
                          alt={doc.title}
                          className="h-full w-full rounded-md border border-slate-900/10 bg-white object-contain shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/15"
                        />

                        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase shadow-sm dark:bg-slate-950/90 dark:text-sky-300">
                          {doc.tag}
                        </span>

                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:bg-white/92 dark:text-slate-950">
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
                          <h3 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-tight text-slate-950 sm:text-lg dark:text-white">
                            {doc.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {doc.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-900/8 pt-3.5 dark:border-white/8">
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="link-slide font-mono text-[11px] font-medium text-slate-700 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                          >
                            View Full
                          </button>
                          <a
                            href={doc.image}
                            download
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                          >
                            <Download className="h-3 w-3" />
                            Save
                          </a>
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
