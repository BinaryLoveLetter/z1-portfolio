import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/site";
import zhCN from "@/locales/zh-CN";
import { getSafeErrorSummary, validateContactBody } from "@/lib/contact";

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

  const validated = validateContactBody(body);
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
