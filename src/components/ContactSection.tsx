"use client";

import { useState } from "react";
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
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { usePortfolio } from "./PortfolioContext";
import { RevealOnScroll } from "./RevealOnScroll";
import { SectionHeading } from "./SectionHeading";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { personal } = portfolioData;
  const { notify } = usePortfolio();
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
      notify(`Copied ${value}`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      notify("Copy not supported in this browser");
    }
  };

  const sendViaBrowserFormSubmit = async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ ok: boolean; message: string }> => {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`,
      {
        method: "POST",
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

    const data = (await res.json()) as {
      success?: boolean | string;
      message?: string;
    };

    const succeeded = data.success === true || data.success === "true";
    const msg = typeof data.message === "string" ? data.message : "";

    if (succeeded) {
      return {
        ok: true,
        message: `Message sent to ${personal.email}. I'll get back to you soon.`,
      };
    }

    if (msg.toLowerCase().includes("activat")) {
      return {
        ok: true,
        message: `One-time activation email sent to ${personal.email}. Open Gmail and click "Activate Form" to receive all future messages automatically.`,
      };
    }

    return {
      ok: false,
      message: msg || "Unable to send message right now. Use Open in Email App below.",
    };
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const submittedSubject = trimmedSubject || `Portfolio Inquiry from ${trimmedName}`;
    const submittedBody = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      submittedSubject
    )}&body=${encodeURIComponent(submittedBody)}`;
    setLastMailtoHref(mailtoUrl);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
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

      if (data.fallbackClient && !website) {
        const direct = await sendViaBrowserFormSubmit({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        });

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
        const direct = await sendViaBrowserFormSubmit({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        });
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
      setFeedback("Network error while sending. You can send it directly via your email app below.");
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
      className="scroll-mt-16 px-5 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <SectionHeading
            index="07"
            label="Contact"
            title="Get in Touch"
            description={`Messages sent here are delivered directly to ${personal.email}.`}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5">
            <div className="tech-panel overflow-hidden rounded-xl border border-slate-900/10 dark:border-white/[0.08]">
              <div className="border-b border-slate-900/8 bg-[#f6f8fa] px-5 py-3 font-mono text-[11px] text-[#57606a] dark:border-white/[0.08] dark:bg-[#151b24]/60 dark:text-[#8b949e]">
                direct_channels
              </div>

              <div className="divide-y divide-slate-900/8 dark:divide-white/[0.06]">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedKey === item.key;
                  return (
                    <div key={item.key} className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]">
                        <Icon className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{item.label}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <a
                          href={item.href}
                          className="link-slide truncate font-mono text-xs font-medium text-[#0d1117] hover:text-emerald-700 dark:text-[#f0f6fc] dark:hover:text-emerald-400"
                        >
                          {item.value}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.key, item.value)}
                          className="btn-nudge inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-900/10 bg-[#f6f8fa] px-2 py-1 font-mono text-[10px] text-[#57606a] hover:border-emerald-500 hover:text-emerald-700 dark:border-white/10 dark:bg-[#090b0f] dark:text-[#8b949e] dark:hover:border-emerald-400 dark:hover:text-emerald-400"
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

                <div className="flex items-center gap-2 px-5 py-3.5 font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {personal.shortLocation} ({personal.timezoneLabel})
                  </span>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 border-t border-slate-900/8 px-5 py-3.5 dark:border-white/[0.06]">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-nudge inline-flex items-center gap-1.5 rounded-md border border-slate-900/10 bg-[#f6f8fa] px-3 py-1.5 text-xs font-medium text-[#0d1117] hover:border-emerald-500 dark:border-white/10 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:hover:border-emerald-400"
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
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7">
            <div className="tech-panel rounded-xl border border-slate-900/10 p-5 sm:p-6 dark:border-white/[0.08]">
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
                      className="mb-1.5 block font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-900/12 bg-[#f6f8fa] px-3.5 py-2.5 text-sm text-[#0d1117] transition-colors placeholder:text-[#57606a]/55 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:placeholder:text-[#8b949e]/45 dark:focus:border-emerald-400 dark:focus:bg-[#151b24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={150}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-900/12 bg-[#f6f8fa] px-3.5 py-2.5 text-sm text-[#0d1117] transition-colors placeholder:text-[#57606a]/55 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:placeholder:text-[#8b949e]/45 dark:focus:border-emerald-400 dark:focus:bg-[#151b24]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject"
                    className="w-full rounded-lg border border-slate-900/12 bg-[#f6f8fa] px-3.5 py-2.5 text-sm text-[#0d1117] transition-colors placeholder:text-[#57606a]/55 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:placeholder:text-[#8b949e]/45 dark:focus:border-emerald-400 dark:focus:bg-[#151b24]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] tracking-wider text-[#57606a] uppercase dark:text-[#8b949e]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    minLength={10}
                    maxLength={2500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-lg border border-slate-900/12 bg-[#f6f8fa] px-3.5 py-2.5 text-sm text-[#0d1117] transition-colors placeholder:text-[#57606a]/55 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#090b0f] dark:text-[#f0f6fc] dark:placeholder:text-[#8b949e]/45 dark:focus:border-emerald-400 dark:focus:bg-[#151b24]"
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
                    className="btn-tactile group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:text-[#090b0f] dark:hover:bg-emerald-400"
                  >
                    <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
