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
      className="scroll-mt-20 border-t border-purple-950/10 py-16 sm:py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="05"
            label="ADV103 Requirements"
            title="Journal, Evaluation & Permit"
            description="HCDC Learning Journal scans, tour evaluation confirmation, and validated final exam permit."
            aside={
              <div
                role="tablist"
                aria-label="Filter tour documents"
                className="inline-flex flex-wrap rounded-xl border border-purple-950/10 bg-white p-1 dark:border-white/10 dark:bg-[#140e24]"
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
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "bg-purple-600 text-white"
                          : "text-[#5a5270] hover:text-[#120d21] dark:text-[#a89ec0] dark:hover:text-white"
                      }`}
                    >
                      {tab}{" "}
                      <span className="opacity-70">({getCount(tab)})</span>
                    </button>
                  );
                })}
              </div>
            }
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc, idx) => (
            <article
              key={doc.id}
              className="card-lift surface-card group flex flex-col overflow-hidden rounded-2xl border border-purple-950/10 hover:border-purple-500/50 dark:border-white/10 dark:hover:border-purple-400/50"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-purple-950/10 bg-[#efebf9] p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-white/10 dark:bg-[#171128]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doc.image}
                  alt={doc.title}
                  className="h-full w-full rounded-md border border-purple-950/10 bg-white object-contain shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.025] dark:border-white/15"
                />

                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#0b0714]/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  Zoom
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-[11px] font-medium text-purple-600 dark:text-purple-400">
                    {doc.subtitle}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-base font-semibold tracking-tight text-[#120d21] dark:text-white">
                    {doc.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-purple-950/8 pt-3.5 dark:border-white/8">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="link-slide text-xs font-medium text-[#120d21] hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                  >
                    View Full
                  </button>
                  <a
                    href={doc.image}
                    download
                    className="inline-flex items-center gap-1 text-xs text-[#5a5270] transition-colors hover:text-purple-600 dark:text-[#a89ec0] dark:hover:text-purple-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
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
