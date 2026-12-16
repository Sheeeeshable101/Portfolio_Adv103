import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Transmission received.",
      });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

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

    /**
     * =========================================================================
     * OPTIONAL PRODUCTION EMAIL DELIVERY ON VERCEL
     * =========================================================================
     * Set RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel Environment Variables
     * to forward submissions directly to your inbox using Resend (free tier).
     * Without those env vars, this route validates & logs cleanly in Vercel logs.
     */
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL;

    if (resendApiKey && contactToEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject || "New Inquiry"} — from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General Inquiry"}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        console.error("[contact] Resend API error:", await resendRes.text());
        return NextResponse.json(
          {
            ok: false,
            error: "Email delivery service returned an error. Please email directly instead.",
          },
          { status: 502 }
        );
      }
    } else {
      // Structured server log visible in Vercel Runtime Logs
      console.info("[contact] New portfolio inquiry:", {
        name,
        email,
        subject: subject || "General Inquiry",
        messageLength: message.length,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Message transmitted successfully. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
