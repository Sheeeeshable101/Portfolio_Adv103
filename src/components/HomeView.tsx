"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Printer } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function HomeView() {
  const { personal, experience, techStack, tourJournals, tourCertificates, tourDocuments } =
    portfolioData;
  const { openPrintCv, notify } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const totalPhotos = tourJournals.reduce((sum, entry) => sum + entry.photos.length, 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(personal.email);
      setCopied(true);
      notify(`Copied ${personal.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const summaryItems = [
    { label: "Institution", value: "Holy Cross of Davao College (BSIT)" },
    { label: "Experience", value: experience.map((e) => e.role).join(" · ") },
    { label: "Tech Stack", value: techStack.map((t) => t.name).join(", ") },
    { label: "Location", value: personal.shortLocation },
  ];

  const portfolioStrip = [
    {
      value: String(tourJournals.length).padStart(2, "0"),
      title: "Company Visits",
      subtitle: "Jairosoft Inc. & PLDT VITRO",
      href: "/jairosoft",
    },
    {
      value: String(totalPhotos).padStart(2, "0"),
      title: "Tour Photographs",
      subtitle: "On-site visit documentation",
      href: "/pldt",
    },
    {
      value: String(tourCertificates.length).padStart(2, "0"),
      title: "Tour Certificate",
      subtitle: "Official completion credential",
      href: "/certificate",
    },
    {
      value: String(tourDocuments.length).padStart(2, "0"),
      title: "Tour Documents",
      subtitle: "Journal, evaluation & permit",
      href: "/documents",
    },
  ];

  return (
    <section className="relative flex min-h-[calc(100vh-8.5rem)] flex-col justify-center overflow-hidden py-14 sm:py-20">
      {/* Subtle Single-Hue Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[12%] h-[380px] w-[380px] rounded-full bg-purple-600/10 blur-[140px] dark:bg-purple-600/18"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Two-Column Executive Hero */}
        <div className="animate-fade-up grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & Primary Actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-purple-700 dark:text-purple-400">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
              <span>{personal.fullName}</span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-[#120d21] sm:text-5xl lg:text-[54px] dark:text-white">
              BSIT Student &amp;
              <br />
              Aspiring Developer.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5a5270] sm:text-base dark:text-[#a89ec0]">
              Studying Bachelor of Science in Information Technology at Holy Cross of Davao College. This portfolio presents my curriculum vitae, technical foundation, and Davao Educational Tour archive.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="btn-tactile group inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
              >
                <span>About &amp; CV</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="btn-nudge inline-flex items-center gap-2 rounded-lg border border-purple-950/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:bg-[#140e24] dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
              >
                <span>Get in Touch</span>
              </Link>

              <button
                type="button"
                onClick={openPrintCv}
                className="link-slide ml-1 inline-flex items-center gap-1.5 py-2 text-xs font-medium text-[#5a5270] hover:text-[#120d21] dark:text-[#a89ec0] dark:hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print CV (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Executive Profile Dossier */}
          <div className="lg:col-span-5">
            <div className="surface-card overflow-hidden rounded-2xl border border-purple-950/10 shadow-sm dark:border-white/10">
              <div className="flex items-center justify-between border-b border-purple-950/8 px-6 py-4 dark:border-white/8">
                <span className="text-xs font-semibold tracking-wide text-[#120d21] dark:text-white">
                  Profile Overview
                </span>
                <span className="font-mono text-[11px] text-purple-600 dark:text-purple-400">
                  ADV103
                </span>
              </div>

              <dl className="divide-y divide-purple-950/8 px-6 dark:divide-white/8">
                {summaryItems.map((row) => (
                  <div key={row.label} className="py-3.5">
                    <dt className="text-[11px] font-medium text-[#5a5270] dark:text-[#a89ec0]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#120d21] dark:text-white">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-center justify-between gap-3 border-t border-purple-950/8 bg-[#f7f5fc] px-6 py-3.5 dark:border-white/8 dark:bg-[#0e091b]">
                <a
                  href={`mailto:${personal.email}`}
                  className="link-slide truncate font-mono text-xs text-[#120d21] hover:text-purple-600 dark:text-[#d1c8e6] dark:hover:text-purple-400"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="btn-nudge inline-flex shrink-0 items-center gap-1 rounded-md border border-purple-950/12 bg-white px-2.5 py-1 text-[11px] font-medium text-[#5a5270] hover:border-purple-500 hover:text-purple-600 dark:border-white/12 dark:bg-[#140e24] dark:text-[#a89ec0] dark:hover:border-purple-400 dark:hover:text-purple-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Portfolio Overview Strip (Single Clean Anchor) */}
        <div
          className="animate-fade-up mt-14 overflow-hidden rounded-2xl border border-purple-950/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#140e24]"
          style={{ animationDelay: "90ms" }}
        >
          <div className="grid grid-cols-1 divide-y divide-purple-950/8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0 dark:divide-white/8">
            {portfolioStrip.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start justify-between gap-4 p-6 transition-colors hover:bg-purple-600/[0.03] dark:hover:bg-purple-500/[0.06]"
              >
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#120d21] transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#120d21] dark:text-white">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#5a5270] dark:text-[#a89ec0]">
                    {item.subtitle}
                  </div>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#5a5270]/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-600 dark:text-[#a89ec0]/60 dark:group-hover:text-purple-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
