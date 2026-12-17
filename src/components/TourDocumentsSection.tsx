"use client";

import { useMemo, useState } from "react";
import { Download, Expand } from "lucide-react";
import { portfolioData, type DocumentCategory } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="06"
            label="ADV103 Documents"
            title="Journal, Evaluation & Permit"
            description="HCDC Learning Journal scans, evaluation survey confirmation, and validated final exam permit."
            aside={
              <div
                role="tablist"
                aria-label="Filter tour documents"
                className="inline-flex flex-wrap rounded-lg border border-slate-900/10 bg-white p-1 dark:border-white/10 dark:bg-[#0f131a]"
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
                      className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        selected
                          ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-[#090b0f]"
                          : "text-[#57606a] hover:text-[#0d1117] dark:text-[#8b949e] dark:hover:text-[#f0f6fc]"
                      }`}
                    >
                      {tab} <span className="opacity-70">({getCount(tab)})</span>
                    </button>
                  );
                })}
              </div>
            }
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc, idx) => (
            <article
              key={doc.id}
              className="card-lift tech-panel group flex flex-col overflow-hidden rounded-xl border border-slate-900/10 hover:border-emerald-500/50 dark:border-white/[0.08] dark:hover:border-emerald-400/50"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="bg-tech-dots relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-slate-900/10 bg-[#eef2f6] p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/[0.08] dark:bg-[#151b24]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doc.image}
                  alt={doc.title}
                  className="h-full w-full rounded border border-slate-900/10 bg-white object-contain shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.025] dark:border-white/15"
                />

                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#090b0f]/85 px-2 py-1 font-mono text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  Zoom
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="font-mono text-[10px] font-medium text-emerald-700 uppercase dark:text-emerald-400">
                    {doc.subtitle}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-tight text-[#0d1117] sm:text-base dark:text-[#f0f6fc]">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57606a] dark:text-[#8b949e]">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-900/8 pt-3 dark:border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="link-slide font-mono text-[11px] font-medium text-[#0d1117] hover:text-emerald-700 dark:text-[#f0f6fc] dark:hover:text-emerald-400"
                  >
                    View Full
                  </button>
                  <a
                    href={doc.image}
                    download
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#57606a] transition-colors hover:text-emerald-700 dark:text-[#8b949e] dark:hover:text-emerald-400"
                  >
                    <Download className="h-3 w-3" />
                    Save
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="DOC"
      />
    </section>
  );
}
