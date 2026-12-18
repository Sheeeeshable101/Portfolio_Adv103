export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 150,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2500,
  maxPayloadBytes: 16_384,
} as const;

export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export interface SanitizedContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; data: SanitizedContactData }
  | { ok: false; error: string };

/**
 * Strips control characters, CR/LF line breaks, and HTML angle brackets
 * from single-line inputs to prevent header injection and raw markup.
 */
export function sanitizeSingleLine(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\r\n\0-\x1F\x7F]+/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Strips disallowed control characters and HTML angle brackets from
 * multi-line message bodies while preserving clean paragraph breaks.
 */
export function sanitizeMultiline(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\r\n?/g, "\n")
    .replace(/[\0-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, "")
    .replace(/[<>]/g, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
}

export function validateContactFields(raw: {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}): ContactValidationResult {
  const name = sanitizeSingleLine(raw.name);
  const email = sanitizeSingleLine(raw.email);
  const subject = sanitizeSingleLine(raw.subject);
  const message = sanitizeMultiline(raw.message);

  if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
    return {
      ok: false,
      error: `Please provide your name (${CONTACT_LIMITS.nameMin}–${CONTACT_LIMITS.nameMax} characters).`,
    };
  }

  if (!EMAIL_REGEX.test(email) || email.length > CONTACT_LIMITS.emailMax) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
    };
  }

  if (subject.length > CONTACT_LIMITS.subjectMax) {
    return {
      ok: false,
      error: `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`,
    };
  }

  if (
    message.length < CONTACT_LIMITS.messageMin ||
    message.length > CONTACT_LIMITS.messageMax
  ) {
    return {
      ok: false,
      error: `Message should be between ${CONTACT_LIMITS.messageMin} and ${CONTACT_LIMITS.messageMax.toLocaleString()} characters.`,
    };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

/**
 * Validates that an external URL uses http(s) before rendering in anchors.
 */
export function isSafeHttpUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
