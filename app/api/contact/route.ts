import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/site";
import zhCN from "@/locales/zh-CN";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 50;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 2000;
const LOG_MESSAGE_MAX = 180;
const RATE_LIMIT_WINDOW = 60_000;
const RATE_LIMIT_MAX = 5;
const CLIENT_IP_HEADERS = ["x-forwarded-for", "cf-connecting-ip", "x-real-ip"] as const;
const contactApiText = zhCN.contactApi;

const rateLimitMap = new Map<string, { count: number; startTime: number }>();

function getClientIp(request: NextRequest): string {
  for (const header of CLIENT_IP_HEADERS) {
    const clientIp = getFirstHeaderValue(request.headers.get(header));
    if (clientIp) {
      return clientIp;
    }
  }

  return "unknown";
}

function getFirstHeaderValue(value: string | null): string | null {
  return value?.split(",").map((item) => item.trim()).find(Boolean) ?? null;
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  pruneExpiredRateLimitEntries(now);
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.startTime > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, startTime: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count += 1;
  return true;
}

function pruneExpiredRateLimitEntries(now: number): void {
  for (const [ip, entry] of rateLimitMap) {
    if (now - entry.startTime > RATE_LIMIT_WINDOW) {
      rateLimitMap.delete(ip);
    }
  }
}

function sanitize(input: string, maxLength: number): string {
  return input
    .replace(/[<>&"']/g, (char) => {
      const map: Record<string, string> = {
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#x27;",
      };
      return map[char] || char;
    })
    .trim()
    .slice(0, maxLength);
}

function getSafeErrorSummary(error: unknown): { name: string; message: string } {
  if (error instanceof Error) {
    return {
      name: error.name || "Error",
      message: sanitizeLogValue(error.message || "No message"),
    };
  }

  return {
    name: "UnknownError",
    message: "Non-error throw",
  };
}

function sanitizeLogValue(value: string): string {
  const redacted = value
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .replace(/\b(?:sk|rk|pk|ghp|github_pat|RESEND)_[A-Za-z0-9_-]{12,}\b/g, "[redacted-secret]");

  return redacted.length > LOG_MESSAGE_MAX
    ? `${redacted.slice(0, LOG_MESSAGE_MAX)}...`
    : redacted;
}

function validateBody(body: unknown): {
  name: string;
  email: string;
  message: string;
} | null {
  if (!body || typeof body !== "object") return null;

  const { name, email, message } = body as Record<string, unknown>;
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";

  if (typeof name !== "string" || !trimmedName || trimmedName.length > NAME_MAX) return null;
  if (
    typeof email !== "string" ||
    !trimmedEmail ||
    trimmedEmail.length > EMAIL_MAX ||
    !EMAIL_REGEX.test(trimmedEmail)
  ) {
    return null;
  }
  if (
    typeof message !== "string" ||
    !trimmedMessage ||
    trimmedMessage.length > MESSAGE_MAX
  ) {
    return null;
  }

  return {
    name: sanitize(trimmedName, NAME_MAX),
    email: sanitize(trimmedEmail, EMAIL_MAX),
    message: sanitize(trimmedMessage, MESSAGE_MAX),
  };
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: contactApiText.rateLimited },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: contactApiText.invalidJson },
      { status: 400 }
    );
  }

  const validated = validateBody(body);
  if (!validated) {
    return NextResponse.json(
      { error: contactApiText.invalidBody },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    if (process.env.NODE_ENV === "development") {
      console.info(contactApiText.devEmailSkipLog, {
        nameLength: validated.name.length,
        emailLength: validated.email.length,
        messageLength: validated.message.length,
      });
      return NextResponse.json({ success: true, mode: "development" });
    }

    return NextResponse.json(
      { error: contactApiText.missingEmailService },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: `${siteConfig.name} Contact <onboarding@resend.dev>`,
      to: [siteConfig.email],
      replyTo: validated.email,
      subject: `${contactApiText.emailSubjectPrefix}${validated.name}${contactApiText.emailSubjectSuffix}`,
      text: [
        `${contactApiText.nameLabel}：${validated.name}`,
        `${contactApiText.emailLabel}：${validated.email}`,
        "",
        validated.message,
      ].join("\n"),
      html: [
        `<h3>${contactApiText.emailHeading}</h3>`,
        `<p><strong>${contactApiText.nameLabel}：</strong>${validated.name}</p>`,
        `<p><strong>${contactApiText.emailLabel}：</strong><a href="mailto:${validated.email}">${validated.email}</a></p>`,
        `<hr style="border-color:#333;margin:16px 0" />`,
        `<p style="white-space:pre-wrap">${validated.message}</p>`,
      ].join(""),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(contactApiText.sendFailureLog, getSafeErrorSummary(error));
    return NextResponse.json(
      { error: contactApiText.sendFailure },
      { status: 500 }
    );
  }
}
