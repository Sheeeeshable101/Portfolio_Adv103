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
      className="scroll-mt-20 border-t border-purple-950/10 py-16 sm:py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            index="04"
            label="Credential"
            title="Educational Tour Certificate"
            description="Official Certificate of Completion issued for the Davao City Educational Tour."
          />
        </RevealOnScroll>

        <div className="space-y-8">
          {tourCertificates.map((cert, idx) => (
            <div
              key={cert.id}
              className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 dark:border-white/10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative flex items-center justify-center border-b border-purple-950/10 bg-[#efebf9] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-white/10 dark:bg-[#171128]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-[440px] w-full rounded-lg border border-purple-950/10 bg-white object-contain shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-white/15"
                    />
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0b0714]/85 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                      Enlarge
                    </span>
                  </button>
                )}

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                      {cert.category}
                    </span>

                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] sm:text-2xl dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
                      {cert.description}
                    </p>

                    <dl className="mt-6 divide-y divide-purple-950/8 border-t border-b border-purple-950/8 text-sm dark:divide-white/8 dark:border-white/8">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
                          Recipient
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.recipient}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
                          Issued By
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.issuer}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
                          Date
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.date}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-xs text-[#5a5270] dark:text-[#a89ec0]">
                          Companies
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.companies.join(" · ")}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {cert.image && (
                      <>
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-purple-500"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          View Full Screen
                        </button>
                        <a
                          href={cert.image}
                          download="Alfonz-Toong-Educational-Tour-Certificate.jpg"
                          className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-purple-950/15 bg-white px-4 py-2.5 text-xs font-medium text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:bg-[#0e091b] dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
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
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-purple-950/15 px-4 py-2.5 text-xs font-medium text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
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
