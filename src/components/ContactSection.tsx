"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeader } from "./SectionHeader";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface ContactSectionProps {
  onNotify?: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const { personal } = portfolioData;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [lastMailtoHref, setLastMailtoHref] = useState<string | null>(null);

  const socialLinks = [
    { label: "GitHub", href: personal.socials.github, icon: GitHubIcon },
    { label: "LinkedIn", href: personal.socials.linkedin, icon: LinkedInIcon },
    { label: "X / Twitter", href: personal.socials.x, icon: XIcon },
  ].filter((item) => Boolean(item.href));

  const handleCopy = async (key: string, value: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopiedKey(key);
      onNotify?.(`Copied ${value}`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onNotify?.("Copy not supported in this browser");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setLastMailtoHref(null);

    const submittedSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const submittedBody = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      submittedSubject
    )}&body=${encodeURIComponent(submittedBody)}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message received.");
      setLastMailtoHref(mailtoUrl);
      onNotify?.("Message sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. You can email directly using the address on the left.");
    }
  };

  const contactItems = [
    {
      key: "email",
      label: "Personal Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
    },
    {
      key: "school-email",
      label: "School Email",
      value: personal.schoolEmail,
      href: `mailto:${personal.schoolEmail}`,
      icon: Mail,
    },
    {
      key: "phone",
      label: "Mobile",
      value: personal.phone,
      href: `tel:${personal.phone}`,
      icon: Phone,
    },
  ].filter((item) => Boolean(item.value));

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 border-t border-slate-900/10 py-18 sm:py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <SectionHeader
              index="06"
              label="Contact"
              title="Get in Touch"
              description="Reach out directly or send a message below."
            />
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Contact Card */}
            <RevealOnScroll className="lg:col-span-5" delayMs={60}>
              <div className="card-lift surface-card rounded-2xl border border-slate-900/10 p-6 hover:border-sky-600/40 dark:border-white/10 dark:hover:border-sky-400/40">
                <div className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                  Direct Contact
                </div>

                <div className="mt-4 space-y-3">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    const isCopied = copiedKey === item.key;
                    return (
                      <div
                        key={item.key}
                        className="rounded-xl border border-slate-900/8 bg-[#f8f9fb] px-4 py-3 transition-colors hover:border-sky-600/40 dark:border-white/8 dark:bg-[#0a0c10] dark:hover:border-sky-400/40"
                      >
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                          <Icon className="h-3 w-3 text-sky-600 dark:text-sky-400" />
                          <span>{item.label}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={item.href}
                            className="link-slide truncate font-mono text-xs font-medium text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                          >
                            {item.value}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(item.key, item.value)}
                            className="btn-nudge inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-900/12 bg-white px-2.5 py-1 font-mono text-[10px] text-slate-700 hover:border-sky-600/50 hover:text-sky-700 dark:border-white/14 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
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
                    );
                  })}

                  <div className="flex items-center gap-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <span>
                      {personal.shortLocation} ({personal.timezoneLabel})
                    </span>
                  </div>
                </div>

                {socialLinks.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-900/8 pt-5 dark:border-white/8">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-nudge inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-[#f8f9fb] px-3.5 py-2 text-xs font-medium text-slate-800 hover:border-sky-600 dark:border-white/12 dark:bg-[#0a0c10] dark:text-slate-200 dark:hover:border-sky-400"
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-slate-400" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </RevealOnScroll>

            {/* Contact Form */}
            <RevealOnScroll className="lg:col-span-7" delayMs={100}>
              <div className="card-lift surface-card rounded-2xl border border-slate-900/10 p-6 hover:border-sky-600/40 sm:p-8 dark:border-white/10 dark:hover:border-sky-400/40">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-500 uppercase"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-900/12 bg-[#f8f9fb] px-4 py-2.5 text-sm text-slate-950 transition-colors placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0a0c10] dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-sky-400 dark:focus:bg-[#11141b]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-500 uppercase"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={150}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-900/12 bg-[#f8f9fb] px-4 py-2.5 text-sm text-slate-950 transition-colors placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0a0c10] dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-sky-400 dark:focus:bg-[#11141b]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-500 uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={150}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Subject"
                      className="w-full rounded-xl border border-slate-900/12 bg-[#f8f9fb] px-4 py-2.5 text-sm text-slate-950 transition-colors placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0a0c10] dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-sky-400 dark:focus:bg-[#11141b]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-slate-500 uppercase"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      minLength={10}
                      maxLength={2500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full resize-none rounded-xl border border-slate-900/12 bg-[#f8f9fb] px-4 py-3 text-sm text-slate-950 transition-colors placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#0a0c10] dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-sky-400 dark:focus:bg-[#11141b]"
                    />
                  </div>

                  {status === "success" && (
                    <div
                      role="status"
                      className="animate-fade-up flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{feedback}</span>
                      </div>
                      {lastMailtoHref && (
                        <a
                          href={lastMailtoHref}
                          className="link-slide inline-flex items-center gap-1 font-mono text-[11px] font-semibold underline-offset-2"
                        >
                          <span>Open in Email App</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {status === "error" && (
                    <div
                      role="alert"
                      className="animate-fade-up flex items-start gap-2.5 rounded-xl border border-rose-600/25 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
                    >
                      <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span>
                        {status === "submitting" ? "Sending..." : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900/10 bg-white pt-9 pb-14 sm:pb-9 dark:border-white/10 dark:bg-[#0d1016]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <a
              href="#top"
              className="link-slide font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.14em] text-slate-950 uppercase dark:text-white"
            >
              {personal.brandMark} {"//"} {personal.edition}
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} {personal.fullName}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <a href="#about" className="link-slide hover:text-slate-950 dark:hover:text-white">
              About
            </a>
            <a href="#jairosoft" className="link-slide hover:text-slate-950 dark:hover:text-white">
              Jairosoft
            </a>
            <a href="#pldt" className="link-slide hover:text-slate-950 dark:hover:text-white">
              PLDT
            </a>
            <a href="#certificates" className="link-slide hover:text-slate-950 dark:hover:text-white">
              Certificate
            </a>
            <a href="#documents" className="link-slide hover:text-slate-950 dark:hover:text-white">
              Documents
            </a>
          </div>

          <a
            href="#top"
            aria-label="Back to top"
            className="btn-nudge inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-[#f8f9fb] text-slate-700 hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-white/12 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:bg-sky-400 dark:hover:text-slate-950"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </>
  );
}
