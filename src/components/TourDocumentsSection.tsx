"use client";

import { useMemo, useState } from "react";
import { BookOpen, Download, Expand, FileCheck2 } from "lucide-react";
import { portfolioData, type DocumentCategory } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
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
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          index="05"
          crumb="Documents"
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
                    className={`btn-nudge rounded-xl border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      selected
                        ? "border-purple-600 bg-purple-600 text-white"
                        : "border-purple-950/12 bg-white text-[#5a5270] hover:border-purple-500/60 hover:text-[#120d21] dark:border-white/12 dark:bg-[#140e24] dark:text-[#c4b8df] dark:hover:border-purple-400/60 dark:hover:text-white"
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc, idx) => {
            const Icon = doc.category === "Learning Journal" ? BookOpen : FileCheck2;

            return (
              <Tilt3DCard
                key={doc.id}
                maxTilt={3.2}
                liftPx={4}
                className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 hover:border-purple-500/60 dark:border-white/10 dark:hover:border-purple-400/60"
              >
                <article className="group flex h-full flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="bg-gallery-dots relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-purple-950/10 bg-[#efebf9] p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-white/10 dark:bg-[#171128]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={doc.image}
                      alt={doc.title}
                      className="h-full w-full rounded-md border border-purple-950/10 bg-white object-contain shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:border-white/15"
                    />

                    <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#120d21] uppercase shadow-sm dark:bg-[#0b0714]/90 dark:text-purple-300">
                      {doc.tag}
                    </span>

                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-purple-600 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-purple-600 uppercase dark:text-purple-400">
                        <Icon className="h-3 w-3" />
                        <span>{doc.subtitle}</span>
                      </div>
                      <h2 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-tight text-[#120d21] dark:text-white">
                        {doc.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
                        {doc.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-purple-950/8 pt-3.5 dark:border-white/8">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="link-slide font-mono text-[11px] font-medium text-[#120d21] hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                      >
                        View Full
                      </button>
                      <a
                        href={doc.image}
                        download
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#5a5270] transition-colors hover:text-purple-600 dark:text-[#a89ec0] dark:hover:text-purple-400"
                      >
                        <Download className="h-3 w-3" />
                        Save
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>

        <PageNav
          prev={{ href: "/certificate", label: "Certificate" }}
          next={{ href: "/contact", label: "Contact" }}
        />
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
