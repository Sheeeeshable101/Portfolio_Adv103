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
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="06"
            label="Documents"
            title="Journal, Evaluation & Permit"
            description="HCDC Learning Journal scans, evaluation survey confirmation, and final exam permit."
            aside={
              <div
                role="tablist"
                aria-label="Filter tour documents"
                className="inline-flex flex-wrap rounded-lg border border-slate-900/10 bg-white p-1 dark:border-cyan-400/20 dark:bg-[#0b111d]"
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
                          ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-[#05080f]"
                          : "text-[#4b5870] hover:text-[#0a101f] dark:text-[#8496b2] dark:hover:text-[#edf4ff]"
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDocs.map((doc, idx) => (
            <article
              key={`${activeTab}-${doc.id}`}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="animate-tab-3d card-lift tech-panel group flex flex-col overflow-hidden rounded-xl border border-slate-900/10 hover:border-cyan-500/60 dark:border-cyan-400/18 dark:hover:border-cyan-400/60"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="bg-tech-dots relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-slate-900/10 bg-[#e9eff7] p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-cyan-400/14 dark:bg-[#0e1626]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doc.image}
                  alt={doc.title}
                  className="h-full w-full rounded border border-slate-900/10 bg-white object-contain shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.025] dark:border-white/15"
                />

                <span className="absolute bottom-2 left-2 rounded border border-cyan-400/35 bg-[#05080f]/85 px-2 py-0.5 text-[10px] font-medium text-cyan-200 backdrop-blur-sm">
                  Document {String(idx + 1).padStart(2, "0")}
                </span>

                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-cyan-500/95 px-2 py-1 font-mono text-[10px] font-semibold text-[#05080f] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  Zoom
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="font-mono text-[10px] font-medium text-cyan-700 uppercase dark:text-cyan-400">
                    {doc.subtitle}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-tight text-[#0a101f] sm:text-base dark:text-[#edf4ff]">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5870] dark:text-[#8496b2]">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-900/8 pt-3 dark:border-cyan-400/10">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="link-slide font-mono text-[11px] font-medium text-[#0a101f] hover:text-cyan-700 dark:text-[#edf4ff] dark:hover:text-cyan-300"
                  >
                    Inspect
                  </button>
                  <a
                    href={doc.image}
                    download
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4b5870] transition-colors hover:text-cyan-700 dark:text-[#8496b2] dark:hover:text-cyan-300"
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
        labelPrefix="Document"
      />
    </section>
  );
}
