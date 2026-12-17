"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Command,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  Server,
  User,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { Tilt3DCard } from "./Tilt3DCard";

const DIRECTORY_CARDS = [
  {
    index: "01",
    href: "/about",
    title: "About & CV",
    detail: "Profile, 3D tech stack, experience & education",
    icon: User,
  },
  {
    index: "02",
    href: "/jairosoft",
    title: "Jairosoft Inc.",
    detail: "Visit 01 · 3 photos, key learnings & reflection",
    icon: Building2,
  },
  {
    index: "03",
    href: "/pldt",
    title: "PLDT VITRO Inc.",
    detail: "Visit 02 · 3 photos, key learnings & reflection",
    icon: Server,
  },
  {
    index: "04",
    href: "/certificate",
    title: "Certificate",
    detail: "Official Davao Educational Tour certificate",
    icon: Award,
  },
  {
    index: "05",
    href: "/documents",
    title: "Documents",
    detail: "Learning journal, evaluation survey & exam permit",
    icon: FileText,
  },
  {
    index: "06",
    href: "/contact",
    title: "Contact",
    detail: "Direct email, mobile number & message form",
    icon: Mail,
  },
] as const;

const TECH_PILLS = [
  { code: "HT", bg: "#E44D26", fg: "#ffffff" },
  { code: "CS", bg: "#1572B6", fg: "#ffffff" },
  { code: "JS", bg: "#F7DF1E", fg: "#120d21" },
  { code: "C+", bg: "#00599C", fg: "#ffffff" },
  { code: "GH", bg: "#24292F", fg: "#ffffff" },
];

export function HomeView() {
  const { personal, experience, techStack, tourJournals, tourCertificates, tourDocuments } =
    portfolioData;
  const { openPrintCv, openCommandPalette } = usePortfolio();

  const totalPhotos = tourJournals.reduce((sum, entry) => sum + entry.photos.length, 0);

  const metrics = [
    {
      value: String(tourJournals.length).padStart(2, "0"),
      label: "Companies Visited",
      href: "/jairosoft",
    },
    {
      value: String(totalPhotos).padStart(2, "0"),
      label: "Tour Photos",
      href: "/pldt",
    },
    {
      value: String(tourCertificates.length).padStart(2, "0"),
      label: "Tour Certificate",
      href: "/certificate",
    },
    {
      value: String(tourDocuments.length).padStart(2, "0"),
      label: "Journal & Proof Docs",
      href: "/documents",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Single-Hue Purple Studio Glow (Matching Reference Mood) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-purple-600/14 blur-[130px] dark:bg-purple-600/24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[340px] -left-24 h-[340px] w-[340px] rounded-full bg-purple-700/10 blur-[120px] dark:bg-purple-700/22"
      />

      {/* Left-Edge Accent Diamond (Reference Motif) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -left-4 hidden h-8 w-8 rotate-45 rounded-sm bg-purple-600 shadow-[0_0_24px_rgba(147,51,234,0.8)] lg:block"
      />

      {/* HERO SECTION */}
      <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-16">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Giant Outlined Watermark ("HELLO") Behind Hero */}
          <div
            aria-hidden="true"
            className="text-outline-watermark pointer-events-none absolute -top-6 right-8 left-4 hidden select-none overflow-hidden text-center font-[family-name:var(--font-space-grotesk)] text-[110px] leading-none font-bold tracking-[0.16em] uppercase md:block lg:text-[152px]"
          >
            HELLO
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 pt-4 lg:grid-cols-12 lg:gap-8 lg:pt-12">
            {/* Left Main Hero Copy */}
            <div className="animate-fade-up lg:col-span-6">
              <p className="font-mono text-xs font-medium tracking-wide text-[#5a5270] dark:text-[#c4b8df]">
                This is {personal.fullName}
              </p>

              <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-[#120d21] sm:text-5xl lg:text-[54px] dark:text-white">
                BSIT Student &amp;
                <br />
                Aspiring Developer
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5a5270] sm:text-[15px] dark:text-[#a89ec0]">
                Holy Cross of Davao College · {personal.shortLocation}. Showcasing my profile, tech stack, and Davao Educational Tour archive.
              </p>

              {/* Signature Reference CTA Pair */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-xs font-semibold tracking-wide text-white hover:bg-purple-500"
                >
                  <span>Say Hello</span>
                </Link>

                <Link
                  href="/about"
                  className="btn-nudge inline-flex items-center gap-2 rounded-xl border border-purple-950/15 bg-white/80 px-6 py-3 text-xs font-semibold tracking-wide text-[#120d21] hover:border-purple-500 hover:text-purple-700 dark:border-white/20 dark:bg-white/[0.04] dark:text-white dark:hover:border-purple-400 dark:hover:text-purple-300"
                >
                  <span>About &amp; CV</span>
                </Link>
              </div>

              {/* Frosted Stack Badge Pill (Reference Sub-Card Motif) */}
              <Link
                href="/about"
                className="btn-nudge group mt-7 inline-flex items-center gap-4 rounded-2xl border border-purple-950/10 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md hover:border-purple-500/50 dark:border-white/10 dark:bg-[#171128]/90 dark:hover:border-purple-400/50"
              >
                <div className="flex -space-x-2">
                  {TECH_PILLS.map((pill) => (
                    <span
                      key={pill.code}
                      style={{ backgroundColor: pill.bg, color: pill.fg }}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-mono text-[9px] font-bold shadow-sm dark:border-[#171128]"
                    >
                      {pill.code}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#120d21] dark:text-white">
                    {techStack.length} Core Tools
                  </div>
                  <div className="text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                    HTML · CSS · JS · C++ · GitHub
                  </div>
                </div>
              </Link>
            </div>

            {/* Right Studio Developer Spotlight Card + Vertical Action Rail */}
            <div
              className="animate-fade-up flex items-center gap-4 lg:col-span-6"
              style={{ animationDelay: "90ms" }}
            >
              <div className="flex-1">
                <Tilt3DCard
                  maxTilt={4}
                  liftPx={5}
                  className="surface-card relative overflow-hidden rounded-3xl border border-purple-950/12 p-6 shadow-xl sm:p-7 dark:border-white/12 dark:shadow-[0_24px_60px_-20px_rgba(147,51,234,0.32)]"
                >
                  {/* Subtle top purple accent hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-purple-600 dark:bg-purple-500"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-600/12 font-[family-name:var(--font-space-grotesk)] text-base font-bold tracking-wider text-purple-700 dark:bg-purple-500/20 dark:text-purple-200">
                        AT
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#120d21] dark:text-white">
                          {personal.fullName}
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                          <MapPin className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                          <span>{personal.shortLocation}</span>
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      BSIT
                    </span>
                  </div>

                  {/* Experience Highlights */}
                  <div className="mt-5 rounded-2xl border border-purple-950/8 bg-[#f7f5fc] p-4 dark:border-white/8 dark:bg-[#0e091b]">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-purple-700 uppercase dark:text-purple-400">
                      <Briefcase className="h-3 w-3" />
                      Experience
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {experience.map((exp) => (
                        <span
                          key={exp.role}
                          className="rounded-lg border border-purple-950/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#120d21] dark:border-white/10 dark:bg-[#171128] dark:text-white"
                        >
                          {exp.role}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dedicated Tour Page Links (Text + Icons Only — Zero Photos on Home) */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <Link
                      href="/jairosoft"
                      className="btn-nudge group flex items-center justify-between rounded-xl border border-purple-950/10 bg-[#f7f5fc] px-3.5 py-2.5 hover:border-purple-500/60 dark:border-white/10 dark:bg-[#0e091b] dark:hover:border-purple-400/60"
                    >
                      <span className="text-xs font-semibold text-[#120d21] dark:text-white">
                        Jairosoft Inc.
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-purple-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-400" />
                    </Link>

                    <Link
                      href="/pldt"
                      className="btn-nudge group flex items-center justify-between rounded-xl border border-purple-950/10 bg-[#f7f5fc] px-3.5 py-2.5 hover:border-purple-500/60 dark:border-white/10 dark:bg-[#0e091b] dark:hover:border-purple-400/60"
                    >
                      <span className="text-xs font-semibold text-[#120d21] dark:text-white">
                        PLDT VITRO
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-purple-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-400" />
                    </Link>

                    <Link
                      href="/certificate"
                      className="btn-nudge group flex items-center justify-between rounded-xl border border-purple-950/10 bg-[#f7f5fc] px-3.5 py-2.5 hover:border-purple-500/60 dark:border-white/10 dark:bg-[#0e091b] dark:hover:border-purple-400/60"
                    >
                      <span className="text-xs font-semibold text-[#120d21] dark:text-white">
                        Certificate
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-purple-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-400" />
                    </Link>

                    <Link
                      href="/documents"
                      className="btn-nudge group flex items-center justify-between rounded-xl border border-purple-950/10 bg-[#f7f5fc] px-3.5 py-2.5 hover:border-purple-500/60 dark:border-white/10 dark:bg-[#0e091b] dark:hover:border-purple-400/60"
                    >
                      <span className="text-xs font-semibold text-[#120d21] dark:text-white">
                        Documents
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-purple-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-400" />
                    </Link>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-purple-950/8 pt-3.5 dark:border-white/8">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
                      HCDC · ADV103
                    </span>
                    <button
                      type="button"
                      onClick={openPrintCv}
                      className="link-slide inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-purple-700 dark:text-purple-400"
                    >
                      <Printer className="h-3 w-3" />
                      <span>Print CV</span>
                    </button>
                  </div>
                </Tilt3DCard>
              </div>

              {/* Right-Edge Vertical Circular Action Buttons (Reference Motif) */}
              <div className="hidden flex-col gap-2.5 sm:flex">
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Email Alfonz"
                  title={personal.email}
                  className="btn-nudge flex h-9 w-9 items-center justify-center rounded-full border border-purple-950/12 bg-white text-[#120d21] shadow-sm hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-white/15 dark:bg-white/95 dark:text-[#120d21] dark:hover:border-purple-500 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${personal.phone}`}
                  aria-label="Call Alfonz"
                  title={personal.phone}
                  className="btn-nudge flex h-9 w-9 items-center justify-center rounded-full border border-purple-950/12 bg-white text-[#120d21] shadow-sm hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-white/15 dark:bg-white/95 dark:text-[#120d21] dark:hover:border-purple-500 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <Link
                  href="/about"
                  aria-label="About and CV"
                  title="About & CV"
                  className="btn-nudge flex h-9 w-9 items-center justify-center rounded-full border border-purple-950/12 bg-white text-[#120d21] shadow-sm hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-white/15 dark:bg-white/95 dark:text-[#120d21] dark:hover:border-purple-500 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  <User className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={openPrintCv}
                  aria-label="Print CV"
                  title="Print / Save CV (PDF)"
                  className="btn-nudge flex h-9 w-9 items-center justify-center rounded-full border border-purple-950/12 bg-white text-[#120d21] shadow-sm hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-white/15 dark:bg-white/95 dark:text-[#120d21] dark:hover:border-purple-500 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  <Printer className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  aria-label="Quick Index"
                  title="Quick Index (Ctrl + K)"
                  className="btn-nudge flex h-9 w-9 items-center justify-center rounded-full border border-purple-950/12 bg-white text-[#120d21] shadow-sm hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-white/15 dark:bg-white/95 dark:text-[#120d21] dark:hover:border-purple-500 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  <Command className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Signature Reference 4-Column Frosted Bottom Metric Bar */}
          <div
            className="animate-fade-up mt-12 rounded-2xl border border-purple-950/10 bg-white/90 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#150f26]/90"
            style={{ animationDelay: "140ms" }}
          >
            <div className="grid grid-cols-2 divide-y divide-purple-950/8 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-white/8">
              {metrics.map((metric) => (
                <Link
                  key={metric.label}
                  href={metric.href}
                  className="group flex flex-col items-center justify-center px-4 py-6 text-center transition-colors hover:bg-purple-600/[0.04] first:rounded-tl-2xl last:rounded-br-2xl dark:hover:bg-purple-500/[0.08]"
                >
                  <div className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-[#120d21] transition-colors group-hover:text-purple-600 sm:text-4xl dark:text-white dark:group-hover:text-purple-400">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-xs text-[#5a5270] dark:text-[#a89ec0]">
                    {metric.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN 6-PAGE DIRECTORY BELOW HERO */}
      <section className="border-t border-purple-950/10 py-14 sm:py-16 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#5a5270] uppercase dark:text-[#a89ec0]">
            <span>Explore Pages</span>
            <span>06 Sections</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTORY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Tilt3DCard
                  key={card.href}
                  maxTilt={3.5}
                  liftPx={4}
                  className="surface-card rounded-2xl border border-purple-950/10 hover:border-purple-500/60 dark:border-white/10 dark:hover:border-purple-400/60"
                >
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between gap-5 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-950/10 bg-[#f7f5fc] text-purple-600 transition-colors group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white dark:border-white/10 dark:bg-[#0e091b] dark:text-purple-400 dark:group-hover:border-purple-500 dark:group-hover:bg-purple-600 dark:group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] text-[#5a5270] dark:text-[#a89ec0]">
                        {card.index}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-[#120d21] transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
                          {card.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-[#5a5270] dark:text-[#a89ec0]">
                          {card.detail}
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-950/12 text-[#5a5270] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white dark:border-white/14 dark:text-[#a89ec0] dark:group-hover:border-purple-500 dark:group-hover:bg-purple-600 dark:group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
