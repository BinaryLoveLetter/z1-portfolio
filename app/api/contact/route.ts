import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/site";
import zhCN from "@/locales/zh-CN";
import { getSafeErrorSummary, isEmailAddress, validateContactBody } from "@/lib/contact";

const RATE_LIMIT_WINDOW = 60_000;
const RATE_LIMIT_MAX = 5;
const EMAIL_RATE_LIMIT_WINDOW = 60 * 60_000;
const EMAIL_RATE_LIMIT_MAX = 3;
const MAX_REQUEST_BYTES = 8 * 1024;
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_TOKEN_MAX = 2048;
const TURNSTILE_TIMEOUT_MS = 5_000;
const REDIS_RATE_LIMIT_TIMEOUT_MS = 2_500;
const CLIENT_IP_HEADERS = ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"] as const;
const CONTACT_FORM_HEADER = "x-contact-form";
const CONTACT_FORM_HEADER_VALUE = siteConfig.name;
const contactApiText = zhCN.contactApi;
const CONTACT_LOG_CODES = {
  devEmailSkipped: "CONTACT_EMAIL_DEV_SKIPPED",
  emailFromInvalid: "CONTACT_EMAIL_FROM_INVALID",
  emailSendFailed: "CONTACT_EMAIL_SEND_FAILED",
  originConfigInvalid: "CONTACT_ORIGIN_CONFIG_INVALID",
  rateLimitConfigInvalid: "CONTACT_RATE_LIMIT_CONFIG_INVALID",
  redisConfigInvalid: "CONTACT_REDIS_CONFIG_INVALID",
  redisRequestFailed: "CONTACT_REDIS_REQUEST_FAILED",
  turnstileConfigInvalid: "CONTACT_TURNSTILE_CONFIG_INVALID",
  turnstileVerifyFailed: "CONTACT_TURNSTILE_VERIFY_FAILED",
} as const;

const rateLimitMap = new Map<string, { count: number; startTime: number }>();

type JsonBodyResult =
  | { ok: true; body: unknown }
  | { ok: false; error: string; status: number };

type RateLimitResult =
  | { ok: true; allowed: boolean }
  | { ok: false; error: string; status: number };

type RedisRateLimitConfig =
  | { ok: true; url: string; token: string }
  | { ok: false; error: string; status: number }
  | null;

type TurnstileConfig =
  | { ok: true; enabled: false }
  | { ok: true; enabled: true; secret: string }
  | { ok: false; error: string; status: number };

type ContactJsonBody =
  | { error: string }
  | { success: true; mode?: "development" };

type ContactLogCode = typeof CONTACT_LOG_CODES[keyof typeof CONTACT_LOG_CODES];

function logContact(
  level: "error" | "info" | "warn",
  code: ContactLogCode,
  message: string,
  details: Record<string, unknown> = {}
) {
  console[level](message, { code, ...details });
}

function contactJson(body: ContactJsonBody, init?: { status?: number }) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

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

function getEnvInt(name: string, fallback: number, min: number, max: number): number {
  const value = process.env[name];
  if (!value) return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < min || parsed > max) {
    logContact("warn", CONTACT_LOG_CODES.rateLimitConfigInvalid, contactApiText.invalidRateLimitConfigLog, { name });
    return fallback;
  }

  return parsed;
}

function getRateLimitKey(scope: "ip" | "email", identifier: string): string {
  const salt = process.env.CONTACT_RATE_LIMIT_KEY_SALT?.trim() || siteConfig.name;
  const digest = createHash("sha256")
    .update(`${salt}:${scope}:${identifier}`)
    .digest("hex")
    .slice(0, 32);

  return `contact:${scope}:${digest}`;
}

function checkMemoryRateLimit(key: string, maxAttempts: number, windowMs: number): boolean {
  const now = Date.now();
  pruneExpiredRateLimitEntries(now);
  const entry = rateLimitMap.get(key);

  if (!entry || now - entry.startTime > windowMs) {
    rateLimitMap.set(key, { count: 1, startTime: now });
    return true;
  }

  if (entry.count >= maxAttempts) {
    return false;
  }

  entry.count += 1;
  return true;
}

function pruneExpiredRateLimitEntries(now: number): void {
  const maxWindowMs = Math.max(
    getEnvInt("CONTACT_RATE_LIMIT_WINDOW_MS", RATE_LIMIT_WINDOW, 1_000, 60 * 60_000),
    getEnvInt("CONTACT_EMAIL_RATE_LIMIT_WINDOW_MS", EMAIL_RATE_LIMIT_WINDOW, 60_000, 24 * 60 * 60_000)
  );

  for (const [key, entry] of rateLimitMap) {
    if (now - entry.startTime > maxWindowMs) {
      rateLimitMap.delete(key);
    }
  }
}

function getRedisRateLimitConfig(): RedisRateLimitConfig {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL?.trim() || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || "";

  if (!rawUrl && !token) return null;

  if (!rawUrl || !token) {
    logContact("warn", CONTACT_LOG_CODES.redisConfigInvalid, contactApiText.invalidRedisRateLimitConfigLog);
    return { ok: false, error: contactApiText.rateLimitUnavailable, status: 503 };
  }

  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      logContact("warn", CONTACT_LOG_CODES.redisConfigInvalid, contactApiText.invalidRedisRateLimitConfigLog);
      return { ok: false, error: contactApiText.rateLimitUnavailable, status: 503 };
    }

    return {
      ok: true,
      url: url.toString().replace(/\/+$/, ""),
      token,
    };
  } catch {
    logContact("warn", CONTACT_LOG_CODES.redisConfigInvalid, contactApiText.invalidRedisRateLimitConfigLog);
    return { ok: false, error: contactApiText.rateLimitUnavailable, status: 503 };
  }
}

async function checkRedisRateLimit(
  config: { url: string; token: string },
  key: string,
  maxAttempts: number,
  windowMs: number
): Promise<RateLimitResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REDIS_RATE_LIMIT_TIMEOUT_MS);
  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));

  try {
    const response = await fetch(`${config.url}/multi-exec`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSeconds],
      ]),
      signal: controller.signal,
    });

    const result = (await response.json().catch(() => null)) as
      | Array<{ result?: unknown; error?: unknown }>
      | { error?: unknown }
      | null;

    if (
      !response.ok ||
      !Array.isArray(result) ||
      result.some((item) => item.error) ||
      typeof result[0]?.result !== "number"
    ) {
      logContact("warn", CONTACT_LOG_CODES.redisRequestFailed, contactApiText.redisRateLimitFailureLog, {
        status: response.status,
      });
      return { ok: false, error: contactApiText.rateLimitUnavailable, status: 503 };
    }

    return { ok: true, allowed: result[0].result <= maxAttempts };
  } catch (error) {
    logContact(
      "warn",
      CONTACT_LOG_CODES.redisRequestFailed,
      contactApiText.redisRateLimitFailureLog,
      getSafeErrorSummary(error)
    );
    return { ok: false, error: contactApiText.rateLimitUnavailable, status: 503 };
  } finally {
    clearTimeout(timeout);
  }
}

async function checkContactRateLimit(
  scope: "ip" | "email",
  identifier: string,
  maxAttempts: number,
  windowMs: number
): Promise<RateLimitResult> {
  const key = getRateLimitKey(scope, identifier);
  const redisConfig = getRedisRateLimitConfig();

  if (redisConfig?.ok === false) {
    return redisConfig;
  }

  if (redisConfig?.ok) {
    return checkRedisRateLimit(redisConfig, key, maxAttempts, windowMs);
  }

  return {
    ok: true,
    allowed: checkMemoryRateLimit(key, maxAttempts, windowMs),
  };
}

function parseContentLength(value: string | null): number | null {
  if (!value) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function isJsonContentType(value: string | null): boolean {
  if (!value) return false;

  const mediaType = value.split(";")[0]?.trim().toLowerCase();
  return mediaType === "application/json" || Boolean(mediaType?.endsWith("+json"));
}

function getByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

async function readJsonBody(request: NextRequest): Promise<JsonBodyResult> {
  if (!isJsonContentType(request.headers.get("content-type"))) {
    return { ok: false, error: contactApiText.unsupportedMediaType, status: 415 };
  }

  const contentLength = parseContentLength(request.headers.get("content-length"));
  if (contentLength !== null && contentLength > MAX_REQUEST_BYTES) {
    return { ok: false, error: contactApiText.requestTooLarge, status: 413 };
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return { ok: false, error: contactApiText.invalidJson, status: 400 };
  }

  if (getByteLength(rawBody) > MAX_REQUEST_BYTES) {
    return { ok: false, error: contactApiText.requestTooLarge, status: 413 };
  }

  try {
    return { ok: true, body: JSON.parse(rawBody) };
  } catch {
    return { ok: false, error: contactApiText.invalidJson, status: 400 };
  }
}

function getAllowedOrigins(): Set<string> {
  const origins = new Set<string>();
  origins.add(new URL(siteConfig.url).origin);

  const configuredOrigins = process.env.CONTACT_ALLOWED_ORIGINS;
  if (configuredOrigins) {
    configuredOrigins
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
      .forEach((origin) => {
        try {
          origins.add(new URL(origin).origin);
        } catch {
          logContact("warn", CONTACT_LOG_CODES.originConfigInvalid, contactApiText.invalidAllowedOriginLog, {
            originLength: origin.length,
          });
        }
      });
  }

  return origins;
}

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const allowedOrigins = getAllowedOrigins();
    if (process.env.NODE_ENV === "development") {
      allowedOrigins.add(request.nextUrl.origin);
    }
    return allowedOrigins.has(new URL(origin).origin);
  } catch {
    return false;
  }
}

function hasRequiredContactFormHeader(request: NextRequest): boolean {
  const requireHeader = process.env.CONTACT_REQUIRE_FORM_HEADER;
  if (requireHeader === "false") return true;
  if (process.env.NODE_ENV === "development" && requireHeader !== "true") return true;

  return request.headers.get(CONTACT_FORM_HEADER) === CONTACT_FORM_HEADER_VALUE;
}

function isHoneypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;

  const website = (body as Record<string, unknown>).website;
  return typeof website === "string" && website.trim().length > 0;
}

function getTurnstileConfig(): TurnstileConfig {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim() || "";

  if (!siteKey && !secret) return { ok: true, enabled: false };

  if (!siteKey || !secret) {
    logContact("warn", CONTACT_LOG_CODES.turnstileConfigInvalid, contactApiText.invalidTurnstileConfigLog, {
      hasSiteKey: Boolean(siteKey),
      hasSecretKey: Boolean(secret),
    });
    return {
      ok: false,
      error: contactApiText.turnstileMisconfigured,
      status: 503,
    };
  }

  return { ok: true, enabled: true, secret };
}

function getTurnstileToken(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;

  const token = (body as Record<string, unknown>).turnstileToken;
  if (typeof token !== "string") return null;

  const trimmedToken = token.trim();
  if (!trimmedToken || trimmedToken.length > TURNSTILE_TOKEN_MAX) return null;

  return trimmedToken;
}

async function verifyTurnstileToken(token: string, ip: string, secret: string): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TURNSTILE_TIMEOUT_MS);

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret,
        response: token,
        ...(ip === "unknown" ? {} : { remoteip: ip }),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      logContact("warn", CONTACT_LOG_CODES.turnstileVerifyFailed, contactApiText.turnstileFailureLog, {
        status: response.status,
      });
      return false;
    }

    const result = (await response.json().catch(() => null)) as { success?: unknown } | null;
    return result?.success === true;
  } catch (error) {
    logContact(
      "warn",
      CONTACT_LOG_CODES.turnstileVerifyFailed,
      contactApiText.turnstileFailureLog,
      getSafeErrorSummary(error)
    );
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function getFromEmailAddress(): string {
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (fromEmail && isEmailAddress(fromEmail)) return fromEmail;

  if (process.env.NODE_ENV === "development" && !fromEmail) {
    return "onboarding@resend.dev";
  }

  logContact("warn", CONTACT_LOG_CODES.emailFromInvalid, contactApiText.invalidFromEmailConfigLog, {
    hasFromEmail: Boolean(fromEmail),
  });
  return "";
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return contactJson(
      { error: contactApiText.forbiddenOrigin },
      { status: 403 }
    );
  }

  if (!hasRequiredContactFormHeader(request)) {
    return contactJson(
      { error: contactApiText.missingRequestHeader },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const ipLimitMax = getEnvInt("CONTACT_RATE_LIMIT_MAX", RATE_LIMIT_MAX, 1, 100);
  const ipLimitWindow = getEnvInt("CONTACT_RATE_LIMIT_WINDOW_MS", RATE_LIMIT_WINDOW, 1_000, 60 * 60_000);
  const ipRateLimit = await checkContactRateLimit("ip", ip, ipLimitMax, ipLimitWindow);

  if (!ipRateLimit.ok) {
    return contactJson(
      { error: ipRateLimit.error },
      { status: ipRateLimit.status }
    );
  }

  if (!ipRateLimit.allowed) {
    return contactJson(
      { error: contactApiText.rateLimited },
      { status: 429 }
    );
  }

  const jsonBody = await readJsonBody(request);
  if (!jsonBody.ok) {
    return contactJson(
      { error: jsonBody.error },
      { status: jsonBody.status }
    );
  }

  const body = jsonBody.body;

  if (isHoneypotFilled(body)) {
    return contactJson(
      { error: contactApiText.spamDetected },
      { status: 400 }
    );
  }

  const validated = validateContactBody(body);
  if (!validated) {
    return contactJson(
      { error: contactApiText.invalidBody },
      { status: 400 }
    );
  }

  const turnstileConfig = getTurnstileConfig();
  if (!turnstileConfig.ok) {
    return contactJson(
      { error: turnstileConfig.error },
      { status: turnstileConfig.status }
    );
  }

  const turnstileToken = getTurnstileToken(body);
  if (turnstileConfig.enabled && !turnstileToken) {
    return contactJson(
      { error: contactApiText.turnstileRequired },
      { status: 400 }
    );
  }

  if (
    turnstileConfig.enabled &&
    turnstileToken &&
    !(await verifyTurnstileToken(turnstileToken, ip, turnstileConfig.secret))
  ) {
    return contactJson(
      { error: contactApiText.turnstileFailed },
      { status: 403 }
    );
  }

  const emailLimitMax = getEnvInt("CONTACT_EMAIL_RATE_LIMIT_MAX", EMAIL_RATE_LIMIT_MAX, 1, 50);
  const emailLimitWindow = getEnvInt(
    "CONTACT_EMAIL_RATE_LIMIT_WINDOW_MS",
    EMAIL_RATE_LIMIT_WINDOW,
    60_000,
    24 * 60 * 60_000
  );
  const emailRateLimit = await checkContactRateLimit(
    "email",
    validated.email.toLowerCase(),
    emailLimitMax,
    emailLimitWindow
  );

  if (!emailRateLimit.ok) {
    return contactJson(
      { error: emailRateLimit.error },
      { status: emailRateLimit.status }
    );
  }

  if (!emailRateLimit.allowed) {
    return contactJson(
      { error: contactApiText.rateLimited },
      { status: 429 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    if (process.env.NODE_ENV === "development") {
      logContact("info", CONTACT_LOG_CODES.devEmailSkipped, contactApiText.devEmailSkipLog, {
        nameLength: validated.name.length,
        emailLength: validated.email.length,
        messageLength: validated.message.length,
      });
      return contactJson({ success: true, mode: "development" });
    }

    return contactJson(
      { error: contactApiText.missingEmailService },
      { status: 503 }
    );
  }

  const fromEmail = getFromEmailAddress();
  if (!fromEmail) {
    return contactJson(
      { error: contactApiText.invalidEmailServiceConfig },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: `${siteConfig.name} Contact <${fromEmail}>`,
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

    return contactJson({ success: true });
  } catch (error) {
    logContact("error", CONTACT_LOG_CODES.emailSendFailed, contactApiText.sendFailureLog, getSafeErrorSummary(error));
    return contactJson(
      { error: contactApiText.sendFailure },
      { status: 500 }
    );
  }
}
