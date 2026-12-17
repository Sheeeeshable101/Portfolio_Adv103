import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field
}

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\r\n\0-\x1F\x7F]+/g, " ")
    .replace(/[<>]/g, "")
    .trim();
}

function sanitizeMultiline(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\0-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Message sent.",
      });
    }

    const name = sanitizeSingleLine(body.name);
    const email = sanitizeSingleLine(body.email);
    const subject = sanitizeSingleLine(body.subject);
    const message = sanitizeMultiline(body.message);

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 150) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2500) {
      return NextResponse.json(
        { ok: false, error: "Message should be between 10 and 2,500 characters." },
        { status: 400 }
      );
    }

    const toEmail = (
      process.env.CONTACT_TO_EMAIL || portfolioData.personal.email
    ).trim();
    const formattedSubject = `[Portfolio] ${subject || "New Inquiry"} — from ${name}`;

    // 1. Optional Resend API (if configured in Vercel Environment Variables)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: formattedSubject,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General Inquiry"}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        console.error("[contact] Resend API error:", await resendRes.text());
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery service returned an error. Please use the direct email option instead.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message: `Message sent to ${toEmail}. I'll get back to you soon.`,
        },
        { status: 200 }
      );
    }

    // 2. Default Zero-Config Email Delivery via FormSubmit -> Personal Email
    const originHeader = request.headers.get("origin") || portfolioData.siteUrl;
    const refererHeader =
      request.headers.get("referer") || `${portfolioData.siteUrl}/#contact`;

    try {
      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: originHeader,
            Referer: refererHeader,
            "User-Agent":
              "Mozilla/5.0 (compatible; PortfolioContact/1.0; +https://toongadv103.vercel.app)",
          },
          body: JSON.stringify({
            name,
            email,
            subject: subject || "Portfolio Inquiry",
            message,
            _subject: formattedSubject,
            _replyto: email,
            _template: "table",
            _captcha: "false",
            _url: `${portfolioData.siteUrl}/#contact`,
          }),
        }
      );

      const contentType = formSubmitRes.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        // Tell the browser client to submit directly to FormSubmit if edge WAF blocks datacenter IP
        return NextResponse.json(
          {
            ok: false,
            fallbackClient: true,
            error: "Retrying email delivery...",
          },
          { status: 502 }
        );
      }

      const data = (await formSubmitRes.json()) as FormSubmitResponse;
      const succeeded = data.success === true || data.success === "true";
      const msg = typeof data.message === "string" ? data.message : "";

      if (succeeded) {
        return NextResponse.json(
          {
            ok: true,
            message: `Message sent to ${toEmail}. I'll get back to you soon.`,
          },
          { status: 200 }
        );
      }

      if (msg.toLowerCase().includes("activat")) {
        return NextResponse.json(
          {
            ok: true,
            needsActivation: true,
            message: `One-time activation email sent to ${toEmail}. Open Gmail and click "Activate Form" to receive all future messages automatically.`,
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          fallbackClient: true,
          error: msg || "Unable to deliver email right now.",
        },
        { status: 502 }
      );
    } catch (err) {
      console.error("[contact] FormSubmit server fetch failed:", err);
      return NextResponse.json(
        {
          ok: false,
          fallbackClient: true,
          error: "Unable to connect to email service from server.",
        },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
