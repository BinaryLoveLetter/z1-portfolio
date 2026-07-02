import { NextResponse } from "next/server";
import { isEmailAddress } from "@/lib/contact";

type HealthStatus = "ok" | "degraded";
type CheckStatus =
  | "configured"
  | "development"
  | "disabled"
  | "memory"
  | "persistent"
  | "missing"
  | "misconfigured";

interface HealthBody {
  status: HealthStatus;
  probe: "readiness";
  checks: {
    email: CheckStatus;
    rateLimit: CheckStatus;
    turnstile: CheckStatus;
  };
}

function hasValue(value: string | undefined): boolean {
  return Boolean(value?.trim());
}

function getEmailStatus(): CheckStatus {
  if (process.env.NODE_ENV === "development") return "development";
  if (!hasValue(process.env.RESEND_API_KEY)) return "missing";
  if (!isEmailAddress(process.env.RESEND_FROM_EMAIL ?? "")) return "misconfigured";

  return "configured";
}

function getRateLimitStatus(): CheckStatus {
  const hasRedisUrl = hasValue(process.env.UPSTASH_REDIS_REST_URL);
  const hasRedisToken = hasValue(process.env.UPSTASH_REDIS_REST_TOKEN);

  if (!hasRedisUrl && !hasRedisToken) return "memory";
  if (hasRedisUrl && hasRedisToken) return "persistent";
  return "misconfigured";
}

function getTurnstileStatus(): CheckStatus {
  const hasSiteKey = hasValue(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const hasSecretKey = hasValue(process.env.TURNSTILE_SECRET_KEY);

  if (!hasSiteKey && !hasSecretKey) return "disabled";
  if (hasSiteKey && hasSecretKey) return "configured";
  return "misconfigured";
}

export function GET() {
  const checks = {
    email: getEmailStatus(),
    rateLimit: getRateLimitStatus(),
    turnstile: getTurnstileStatus(),
  };
  const hasProductionMemoryRateLimit = process.env.NODE_ENV === "production" && checks.rateLimit === "memory";
  const hasBlockingIssue =
    checks.email === "missing" || hasProductionMemoryRateLimit || Object.values(checks).includes("misconfigured");
  const body: HealthBody = {
    status: hasBlockingIssue ? "degraded" : "ok",
    probe: "readiness",
    checks,
  };

  return NextResponse.json(body, {
    status: hasBlockingIssue ? 503 : 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
