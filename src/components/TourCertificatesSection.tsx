"use client";

import { useMemo, useState } from "react";
import { Download, Expand, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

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
      id="certificate"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-14 sm:px-8 lg:px-12 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="05"
            label="Credential"
            title="Educational Tour Certificate"
            description="Official Certificate of Completion for the Davao City Educational Tour."
          />
        </RevealOnScroll>

        <div className="space-y-6">
          {tourCertificates.map((cert, idx) => (
            <div
              key={cert.id}
              className="tech-panel overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/[0.08]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="bg-tech-dots group relative flex items-center justify-center border-b border-slate-900/10 bg-[#eef2f6] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-white/[0.08] dark:bg-[#151b24]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-[420px] w-full rounded-lg border border-slate-900/10 bg-white object-contain shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-white/15"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-md bg-[#090b0f]/85 px-2.5 py-1.5 font-mono text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Enlarge
                    </span>
                  </button>
                )}

                <div className="flex flex-col justify-between p-6 lg:col-span-5">
                  <div>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-400">
                      {cert.category}
                    </span>

                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#0d1117] dark:text-[#f0f6fc]">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#57606a] sm:text-sm dark:text-[#8b949e]">
                      {cert.description}
                    </p>

                    <dl className="mt-5 divide-y divide-slate-900/8 border-t border-b border-slate-900/8 text-xs dark:divide-white/[0.06] dark:border-white/[0.06]">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#57606a] dark:text-[#8b949e]">Recipient</dt>
                        <dd className="text-right font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                          {cert.recipient}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#57606a] dark:text-[#8b949e]">Issued By</dt>
                        <dd className="text-right font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                          {cert.issuer}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#57606a] dark:text-[#8b949e]">Date</dt>
                        <dd className="text-right font-medium text-[#0d1117] dark:text-[#f0f6fc]">
                          {cert.date}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#57606a] dark:text-[#8b949e]">Companies</dt>
                        <dd className="text-right font-medium text-[#0d1117] dark:text-[#f0f6fc]">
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
                          className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-[#090b0f] dark:hover:bg-emerald-400"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          View Full
                        </button>
                        <a
                          href={cert.image}
                          download="Alfonz-Toong-Educational-Tour-Certificate.jpg"
                          className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-slate-900/12 bg-white px-3.5 py-2 text-xs font-medium text-[#0d1117] hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/12 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:hover:border-emerald-400/60 dark:hover:text-emerald-400"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </a>
                      </>
                    )}
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-slate-900/12 px-3.5 py-2 text-xs font-medium text-[#0d1117] hover:border-emerald-500 dark:border-white/12 dark:text-[#f0f6fc] dark:hover:border-emerald-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="CERT"
      />
    </section>
  );
}
