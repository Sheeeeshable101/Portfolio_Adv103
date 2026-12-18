"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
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
import { copyToClipboard } from "@/lib/clipboard";
import {
  CONTACT_LIMITS,
  isSafeHttpUrl,
  validateContactFields,
  type SanitizedContactData,
} from "@/lib/contact";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { usePortfolio } from "./PortfolioContext";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { personal } = portfolioData;
  const { notify } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [lastMailtoHref, setLastMailtoHref] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const socialLinks = [
    { label: "GitHub", href: personal.socials.github, icon: GitHubIcon },
    { label: "LinkedIn", href: personal.socials.linkedin, icon: LinkedInIcon },
    { label: "X / Twitter", href: personal.socials.x, icon: XIcon },
  ].filter((item) => isSafeHttpUrl(item.href));

  const handleCopy = async (key: string, value: string) => {
    const copied = await copyToClipboard(value);
    if (!copied) {
      notify("Copy not supported in this browser");
      return;
    }
    setCopiedKey(key);
    notify(`Copied ${value}`);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const sendViaBrowserFormSubmit = async (
    payload: SanitizedContactData
  ): Promise<{ ok: boolean; message: string }> => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10_000);

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`,
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            subject: payload.subject || "Portfolio Inquiry",
            message: payload.message,
            _subject: `[Portfolio] ${payload.subject || "New Inquiry"} — from ${payload.name}`,
            _replyto: payload.email,
            _template: "table",
            _captcha: "false",
            _url: `${portfolioData.siteUrl}/#contact`,
          }),
        }
      );

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("application/json")) {
        return {
          ok: false,
          message: "Unable to send message right now. Use Open in Email App below.",
        };
      }

      const data = (await res.json()) as {
        success?: boolean | string;
        message?: string;
      };

      const succeeded = data.success === true || data.success === "true";
      const upstreamMsg = typeof data.message === "string" ? data.message : "";

      if (succeeded) {
        return {
          ok: true,
          message: `Message sent to ${personal.email}. I'll get back to you soon.`,
        };
      }

      if (upstreamMsg.toLowerCase().includes("activat")) {
        return {
          ok: true,
          message: `One-time activation email sent to ${personal.email}. Open Gmail and click "Activate Form" to receive all future messages automatically.`,
        };
      }

      return {
        ok: false,
        message: "Unable to send message right now. Use Open in Email App below.",
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (website.trim().length > 0) {
      setStatus("success");
      setFeedback(`Message sent to ${personal.email}. I'll get back to you soon.`);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      return;
    }

    const validation = validateContactFields({ name, email, subject, message });
    if (!validation.ok) {
      setStatus("error");
      setFeedback(validation.error);
      return;
    }

    const sanitized = validation.data;
    setStatus("submitting");

    const submittedSubject =
      sanitized.subject || `Portfolio Inquiry from ${sanitized.name}`;
    const submittedBody = `From: ${sanitized.name} (${sanitized.email})\n\n${sanitized.message}`;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      submittedSubject
    )}&body=${encodeURIComponent(submittedBody)}`;
    setLastMailtoHref(mailtoUrl);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...sanitized,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fallbackClient?: boolean;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        setFeedback(data.message || `Message sent to ${personal.email}.`);
        notify("Email sent");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (data.fallbackClient) {
        const direct = await sendViaBrowserFormSubmit(sanitized);

        if (direct.ok) {
          setStatus("success");
          setFeedback(direct.message);
          notify("Email sent");
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
          return;
        }

        setStatus("error");
        setFeedback(direct.message);
        return;
      }

      setStatus("error");
      setFeedback(data.error || "Unable to send message. Please try again.");
    } catch {
      try {
        const direct = await sendViaBrowserFormSubmit(sanitized);
        if (direct.ok) {
          setStatus("success");
          setFeedback(direct.message);
          notify("Email sent");
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
          return;
        }
      } catch {
        // Fall through to error message with mailto fallback
      }
      setStatus("error");
      setFeedback(
        "Network error while sending. You can send it directly via your email app below."
      );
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
    <section
      id="contact"
      className="scroll-mt-16 px-5 py-10 sm:px-8 sm:py-12 lg:scroll-mt-4 lg:px-10 xl:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll variant="wipe">
          <SectionHeading
            index="07"
            label="Contact"
            title="Get in Touch"
            description={`Messages sent here are forwarded directly to ${personal.email}.`}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <RevealOnScroll variant="box3d" className="lg:col-span-5">
            <div className="tech-panel flex h-full flex-col overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/18">
              <div className="flex items-center justify-between border-b border-slate-900/8 bg-[#e9eff7] px-5 py-3 text-xs font-semibold text-[#0a101f] dark:border-cyan-400/15 dark:bg-[#0e1626] dark:text-[#edf4ff]">
                <span>Direct Contact</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>

              <div className="divide-y divide-slate-900/8 dark:divide-cyan-400/10">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedKey === item.key;
                  return (
                    <div key={item.key} className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-cyan-700 uppercase dark:text-cyan-400/90">
                        <Icon className="h-3 w-3" />
                        <span>{item.label}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <a
                          href={item.href}
                          className="link-slide truncate text-sm font-medium text-[#0a101f] hover:text-cyan-700 dark:text-[#edf4ff] dark:hover:text-cyan-300"
                        >
                          {item.value}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.key, item.value)}
                          className="btn-nudge inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-900/10 bg-[#f3f6fb] px-2.5 py-1 text-[11px] font-medium text-[#4b5870] hover:border-cyan-500 hover:text-cyan-700 dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#8496b2] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                        >
                          {isCopied ? (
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
                  );
                })}

                <div className="flex items-center gap-2 px-5 py-3.5 text-xs text-[#4b5870] dark:text-[#8496b2]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <span>
                    {personal.shortLocation} ({personal.timezoneLabel})
                  </span>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 border-t border-slate-900/8 px-5 py-3.5 dark:border-cyan-400/10">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-md border border-slate-900/10 bg-[#f3f6fb] px-3 py-1.5 text-xs font-medium text-[#0a101f] hover:border-cyan-500 dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#edf4ff] dark:hover:border-cyan-400"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </RevealOnScroll>

          {/* Contact Form Panel */}
          <RevealOnScroll variant="box3d" delayMs={80} className="lg:col-span-7">
            <div className="tech-panel tech-brackets flex h-full flex-col overflow-hidden rounded-xl border border-slate-900/10 dark:border-cyan-400/20">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/8 bg-[#e9eff7] px-5 py-3 text-xs dark:border-cyan-400/15 dark:bg-[#0e1626]">
                <span className="font-semibold text-[#0a101f] dark:text-[#edf4ff]">
                  Send a Message
                </span>
                <span className="text-[11px] text-[#4b5870] dark:text-[#8496b2]">
                  Delivered to {personal.email}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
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
                      className="mb-1.5 block text-xs font-medium text-[#0a101f] dark:text-[#c9d6ea]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={CONTACT_LIMITS.nameMin}
                      maxLength={CONTACT_LIMITS.nameMax}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-900/12 bg-[#f3f6fb] px-3.5 py-2.5 text-sm text-[#0a101f] transition-colors placeholder:text-[#4b5870]/55 focus:border-cyan-600 focus:bg-white focus:outline-none dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#edf4ff] dark:placeholder:text-[#8496b2]/45 dark:focus:border-cyan-400 dark:focus:bg-[#0e1626]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#0a101f] dark:text-[#c9d6ea]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={CONTACT_LIMITS.emailMax}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-900/12 bg-[#f3f6fb] px-3.5 py-2.5 text-sm text-[#0a101f] transition-colors placeholder:text-[#4b5870]/55 focus:border-cyan-600 focus:bg-white focus:outline-none dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#edf4ff] dark:placeholder:text-[#8496b2]/45 dark:focus:border-cyan-400 dark:focus:bg-[#0e1626]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#0a101f] dark:text-[#c9d6ea]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={CONTACT_LIMITS.subjectMax}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject"
                    className="w-full rounded-lg border border-slate-900/12 bg-[#f3f6fb] px-3.5 py-2.5 text-sm text-[#0a101f] transition-colors placeholder:text-[#4b5870]/55 focus:border-cyan-600 focus:bg-white focus:outline-none dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#edf4ff] dark:placeholder:text-[#8496b2]/45 dark:focus:border-cyan-400 dark:focus:bg-[#0e1626]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#0a101f] dark:text-[#c9d6ea]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    minLength={CONTACT_LIMITS.messageMin}
                    maxLength={CONTACT_LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-lg border border-slate-900/12 bg-[#f3f6fb] px-3.5 py-2.5 text-sm text-[#0a101f] transition-colors placeholder:text-[#4b5870]/55 focus:border-cyan-600 focus:bg-white focus:outline-none dark:border-cyan-400/15 dark:bg-[#05080f] dark:text-[#edf4ff] dark:placeholder:text-[#8496b2]/45 dark:focus:border-cyan-400 dark:focus:bg-[#0e1626]"
                  />
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="animate-fade-up flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                    {lastMailtoHref && (
                      <a
                        href={lastMailtoHref}
                        className="link-slide inline-flex items-center gap-1 font-mono text-[11px] font-semibold"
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
                    className="animate-fade-up flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-300"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </div>
                    {lastMailtoHref && (
                      <a
                        href={lastMailtoHref}
                        className="link-slide inline-flex items-center gap-1 font-mono text-[11px] font-semibold"
                      >
                        <span>Open in Email App</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-tactile btn-pixel-sweep group inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm dark:bg-cyan-400 dark:text-[#05080f] dark:hover:bg-cyan-300"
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
  );
}
