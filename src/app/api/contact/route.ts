import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";
import {
  CONTACT_LIMITS,
  EMAIL_REGEX,
  validateContactFields,
} from "@/lib/contact";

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

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 500;
const UPSTREAM_TIMEOUT_MS = 10_000;

const rateLimitStore = new Map<string, number[]>();

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const recent = (rateLimitStore.get(clientKey) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(clientKey, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateLimitStore.set(clientKey, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function getTrustedOrigin(request: Request): string {
  const fallback = portfolioData.siteUrl;
  const rawOrigin = request.headers.get("origin");
  if (!rawOrigin) return fallback;

  try {
    const parsed = new URL(rawOrigin);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return fallback;
    }
    const configuredHost = new URL(fallback).host;
    const requestHost = request.headers.get("host");
    if (
      parsed.host === configuredHost ||
      (requestHost && parsed.host === requestHost)
    ) {
      return parsed.origin;
    }
  } catch {
    // Ignore malformed origin
  }

  return fallback;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      { ok: false, error: "Unsupported content type. Expected JSON." },
      415
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > CONTACT_LIMITS.maxPayloadBytes) {
      return jsonResponse(
        { ok: false, error: "Request payload is too large." },
        413
      );
    }
  }

  const rateLimit = checkRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: "Too many messages sent recently. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSec) }
    );
  }

  try {
    const rawBody = await request.text();
    if (rawBody.length > CONTACT_LIMITS.maxPayloadBytes) {
      return jsonResponse(
        { ok: false, error: "Request payload is too large." },
        413
      );
    }

    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse(
        { ok: false, error: "Invalid request payload. Please try again." },
        400
      );
    }

    const body = parsed as ContactPayload;

    // Silent honeypot check for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return jsonResponse({ ok: true, message: "Message sent." }, 200);
    }

    const validation = validateContactFields(body);
    if (!validation.ok) {
      return jsonResponse({ ok: false, error: validation.error }, 400);
    }

    const { name, email, subject, message } = validation.data;

    const toEmail = (
      process.env.CONTACT_TO_EMAIL || portfolioData.personal.email
    ).trim();

    if (!EMAIL_REGEX.test(toEmail)) {
      console.error("[contact] Invalid destination email configuration.");
      return jsonResponse(
        { ok: false, error: "Contact destination is temporarily unavailable." },
        500
      );
    }

    const formattedSubject = `[Portfolio] ${subject || "New Inquiry"} — from ${name}`;

    // 1. Optional Resend API (when configured via environment variables)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from:
              process.env.CONTACT_FROM_EMAIL?.trim() ||
              "Portfolio <onboarding@resend.dev>",
            to: [toEmail],
            reply_to: email,
            subject: formattedSubject,
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General Inquiry"}\n\n${message}`,
          }),
        });

        if (!resendRes.ok) {
          console.error("[contact] Resend API returned status:", resendRes.status);
          return jsonResponse(
            {
              ok: false,
              error:
                "Email delivery service returned an error. Please use the direct email option instead.",
            },
            502
          );
        }

        return jsonResponse(
          {
            ok: true,
            message: `Message sent to ${toEmail}. I'll get back to you soon.`,
          },
          200
        );
      } catch (err) {
        console.error("[contact] Resend API request failed:", err);
        return jsonResponse(
          {
            ok: false,
            error:
              "Unable to reach the email delivery service right now. Please use the direct email option instead.",
          },
          502
        );
      }
    }

    // 2. Default zero-config delivery via FormSubmit
    const trustedOrigin = getTrustedOrigin(request);
    const trustedReferer = `${trustedOrigin}/#contact`;

    try {
      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`,
        {
          method: "POST",
          signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: trustedOrigin,
            Referer: trustedReferer,
            "User-Agent": `Mozilla/5.0 (compatible; PortfolioContact/1.0; +${portfolioData.siteUrl})`,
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

      const upstreamContentType = formSubmitRes.headers.get("content-type") || "";
      if (!upstreamContentType.toLowerCase().includes("application/json")) {
        return jsonResponse(
          {
            ok: false,
            fallbackClient: true,
            error: "Retrying email delivery...",
          },
          502
        );
      }

      const data = (await formSubmitRes.json()) as FormSubmitResponse;
      const succeeded = data.success === true || data.success === "true";
      const upstreamMsg = typeof data.message === "string" ? data.message : "";

      if (succeeded) {
        return jsonResponse(
          {
            ok: true,
            message: `Message sent to ${toEmail}. I'll get back to you soon.`,
          },
          200
        );
      }

      if (upstreamMsg.toLowerCase().includes("activat")) {
        return jsonResponse(
          {
            ok: true,
            needsActivation: true,
            message: `One-time activation email sent to ${toEmail}. Open Gmail and click "Activate Form" to receive all future messages automatically.`,
          },
          200
        );
      }

      return jsonResponse(
        {
          ok: false,
          fallbackClient: true,
          error: "Unable to deliver email right now. Please try again or use your email app.",
        },
        502
      );
    } catch (err) {
      console.error("[contact] FormSubmit server fetch failed:", err);
      return jsonResponse(
        {
          ok: false,
          fallbackClient: true,
          error: "Unable to connect to email service from server.",
        },
        502
      );
    }
  } catch {
    return jsonResponse(
      { ok: false, error: "Invalid request payload. Please try again." },
      400
    );
  }
}
