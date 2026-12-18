"use client";

import { useMemo, useState } from "react";
import { Download, Expand, ExternalLink, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { isSafeHttpUrl } from "@/lib/contact";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function TourCertificatesSection() {
  const { tourCertificates } = portfolioData;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { lightboxItems, lightboxIndexById } = useMemo(() => {
    const items: LightboxItem[] = [];
    const indexMap = new Map<string, number>();

    for (const cert of tourCertificates) {
      if (!cert.image) continue;
      indexMap.set(cert.id, items.length);
      items.push({
        src: cert.image,
        alt: cert.title,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date}`,
        caption: cert.description || undefined,
        whiteBg: true,
      });
    }

    return { lightboxItems: items, lightboxIndexById: indexMap };
  }, [tourCertificates]);

  return (
    <section
      id="certificate"
      className="scroll-mt-16 border-b border-slate-900/10 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12 dark:border-cyan-400/14"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="05"
            label="Certificate"
            title="Educational Tour Certificate"
            description="Official Certificate of Completion for the Davao City Educational Tour."
          />
        </RevealOnScroll>

        <div className="space-y-6">
          {tourCertificates.map((cert, idx) => {
            const certLightboxIdx = lightboxIndexById.get(cert.id) ?? null;
            return (
              <RevealOnScroll key={cert.id} variant="box3d" delayMs={idx * 70}>
                <div className="tech-panel tech-brackets overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/20">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {cert.image && certLightboxIdx !== null && (
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(certLightboxIdx)}
                        className="bg-tech-dots group relative flex items-center justify-center border-b border-slate-900/10 bg-[#e9eff7] p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-cyan-400/15 dark:bg-[#0e1626]"
                      >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-[380px] w-full rounded-lg border border-slate-900/10 bg-white object-contain shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-white/15"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-md bg-cyan-500 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#05080f] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Inspect
                    </span>
                  </button>
                )}

                <div className="flex flex-col justify-between p-6 lg:col-span-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                      <ShieldCheck className="h-3 w-3" />
                      {cert.category}
                    </span>

                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[#0a101f] dark:text-[#edf4ff]">
                      {cert.title}
                    </h3>
                    {cert.description ? (
                      <p className="mt-2 text-xs leading-relaxed text-[#4b5870] sm:text-sm dark:text-[#8496b2]">
                        {cert.description}
                      </p>
                    ) : null}

                    <dl className="mt-5 divide-y divide-slate-900/8 border-t border-b border-slate-900/8 text-xs dark:divide-cyan-400/10 dark:border-cyan-400/10">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[10px] text-[#4b5870] uppercase dark:text-[#8496b2]">
                          Recipient
                        </dt>
                        <dd className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                          {cert.recipient}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[10px] text-[#4b5870] uppercase dark:text-[#8496b2]">
                          Issued By
                        </dt>
                        <dd className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                          {cert.issuer}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[10px] text-[#4b5870] uppercase dark:text-[#8496b2]">
                          Date
                        </dt>
                        <dd className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                          {cert.date}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="font-mono text-[10px] text-[#4b5870] uppercase dark:text-[#8496b2]">
                          Companies
                        </dt>
                        <dd className="text-right font-medium text-[#0a101f] dark:text-[#edf4ff]">
                          {cert.companies.join(" · ")}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    {cert.image && certLightboxIdx !== null && (
                      <>
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(certLightboxIdx)}
                          className="btn-tactile btn-pixel-sweep inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          View Full
                        </button>
                        <a
                          href={cert.image}
                          download="Alfonz-Toong-Educational-Tour-Certificate.jpg"
                          className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-slate-900/12 bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#0a101f] hover:border-cyan-500 hover:text-cyan-700 dark:border-cyan-400/20 dark:bg-[#05080f] dark:text-[#edf4ff] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Save
                        </a>
                      </>
                    )}
                    {isSafeHttpUrl(cert.pdfUrl) && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-lg border border-slate-900/12 px-3.5 py-2 font-mono text-xs font-medium text-[#0a101f] hover:border-cyan-500 dark:border-cyan-400/20 dark:text-[#edf4ff] dark:hover:border-cyan-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
              </div>
            </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        labelPrefix="Certificate"
      />
    </section>
  );
}
