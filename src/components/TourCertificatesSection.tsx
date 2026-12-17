"use client";

import { useMemo, useState } from "react";
import { Download, Expand, ExternalLink, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { PageHeader } from "./PageHeader";
import { PageNav } from "./PageNav";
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
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          index="04"
          crumb="Certificate"
          title="Educational Tour Certificate"
          description="Official Certificate of Completion for the Davao City Educational Tour."
        />

        <div className="space-y-8">
          {tourCertificates.map((cert, idx) => (
            <Tilt3DCard
              key={cert.id}
              maxTilt={2}
              liftPx={4}
              className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 hover:border-purple-500/60 dark:border-white/10 dark:hover:border-purple-400/60"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="bg-gallery-dots group relative flex items-center justify-center border-b border-purple-950/10 bg-[#efebf9] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-white/10 dark:bg-[#171128]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-[440px] w-full rounded-lg border border-purple-950/10 bg-white object-contain shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/15"
                    />
                    <span className="btn-nudge absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase group-hover:bg-purple-500">
                      <Expand className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>
                )}

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {cert.category}
                    </div>

                    <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#120d21] sm:text-2xl dark:text-white">
                      {cert.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5a5270] dark:text-[#c4b8df]">
                      {cert.description}
                    </p>

                    <dl className="mt-5 divide-y divide-purple-950/8 border-t border-b border-purple-950/8 text-sm dark:divide-white/8 dark:border-white/8">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[11px] tracking-wider text-[#5a5270] uppercase dark:text-[#a89ec0]">
                          Recipient
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.recipient}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[11px] tracking-wider text-[#5a5270] uppercase dark:text-[#a89ec0]">
                          Issued By
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.issuer}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[11px] tracking-wider text-[#5a5270] uppercase dark:text-[#a89ec0]">
                          Date
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
                          {cert.date}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[11px] tracking-wider text-[#5a5270] uppercase dark:text-[#a89ec0]">
                          Companies
                        </dt>
                        <dd className="text-right font-medium text-[#120d21] dark:text-white">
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
                          className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-purple-500"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          View Full
                        </button>
                        <a
                          href={cert.image}
                          download="Alfonz-Toong-Educational-Tour-Certificate.jpg"
                          className="btn-nudge inline-flex items-center gap-1.5 rounded-xl border border-purple-950/15 bg-white px-4 py-2.5 font-mono text-xs text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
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
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-xl border border-purple-950/15 px-4 py-2.5 font-mono text-xs text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        <PageNav
          prev={{ href: "/pldt", label: "PLDT VITRO Inc.", caption: "Visit 02" }}
          next={{ href: "/documents", label: "Documents" }}
        />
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
