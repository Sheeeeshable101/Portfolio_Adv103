"use client";

import { useMemo, useState } from "react";
import { Download, Expand, ExternalLink, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";
import { Tilt3DCard } from "./Tilt3DCard";

export function TourCertificatesSection() {
  const { tourCertificates } = portfolioData;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      tourCertificates
        .filter((c) => Boolean(c.image))
        .map((c) => ({
          src: c.image as string,
          alt: c.title,
          title: c.title,
          subtitle: `${c.issuer} · ${c.date}`,
          caption: c.description,
          whiteBg: true,
        })),
    [tourCertificates]
  );

  return (
    <section
      id="certificates"
      className="scroll-mt-20 border-t border-slate-900/10 py-20 sm:py-28 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            index="05"
            label="Verified Credential"
            title="Educational Tour Certificate"
            description="Official Certificate of Completion issued for the Davao City Educational Tour covering Jairosoft Inc. and PLDT VITRO Inc."
          />
        </RevealOnScroll>

        <div className="space-y-8">
          {tourCertificates.map((cert, idx) => (
            <RevealOnScroll key={cert.id} delayMs={80}>
              <Tilt3DCard
                maxTilt={2.6}
                liftPx={5}
                glowColor="rgba(16, 185, 129, 0.24)"
                className="surface-glass overflow-hidden rounded-2xl border border-slate-900/12 hover:border-emerald-500/50 dark:border-white/12 dark:hover:border-emerald-400/50"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Archival Matted Display Frame */}
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="bg-gallery-dots group relative flex items-center justify-center border-b border-slate-900/10 bg-[#eaf0f8] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-white/10 dark:bg-[#0b1120]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="max-h-[440px] w-full rounded-lg border border-slate-900/12 bg-white object-contain shadow-xl shadow-slate-900/15 transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/15 dark:shadow-black/70"
                      />
                      <span className="btn-nudge absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-slate-950/90 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-md group-hover:bg-sky-600 dark:bg-white/92 dark:text-slate-950 dark:group-hover:bg-sky-400">
                        <Expand className="h-3 w-3" />
                        Zoom &amp; Save
                      </span>
                    </button>
                  )}

                  {/* Specification Column */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-700 uppercase dark:border-emerald-400/25 dark:text-emerald-300">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {cert.category}
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {cert.description}
                      </p>

                      <dl className="mt-6 divide-y divide-slate-900/8 border-t border-b border-slate-900/8 text-sm dark:divide-white/8 dark:border-white/8">
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                            Recipient
                          </dt>
                          <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                            {cert.recipient}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                            Issued By
                          </dt>
                          <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                            {cert.issuer}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                            Date
                          </dt>
                          <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                            {cert.date}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                            Companies
                          </dt>
                          <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                            {cert.companies.join(" · ")}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      {cert.image && (
                        <>
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-sky-500 hover:to-indigo-500 dark:from-sky-400 dark:to-indigo-400 dark:text-slate-950"
                          >
                            <Expand className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
                            Inspect Full View
                          </button>
                          <a
                            href={cert.image}
                            download
                            className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-white/85 px-4 py-2.5 font-mono text-xs text-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Save
                          </a>
                        </>
                      )}
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-nudge inline-flex items-center gap-1.5 rounded-full border border-slate-900/18 px-4 py-2.5 font-mono text-xs text-slate-800 hover:border-sky-600 hover:text-sky-700 dark:border-white/18 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="CERT."
      />
    </section>
  );
}
