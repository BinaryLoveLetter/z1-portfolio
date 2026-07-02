import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";

async function loadGet() {
  vi.resetModules();
  const route = await import("./route");
  return route.GET;
}

describe("GET /api/health", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");
    vi.stubEnv("RESEND_FROM_EMAIL", "contact@lzq0325.icu");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-redis-token");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("配置完整时返回 ok", async () => {
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toEqual({
      status: "ok",
      probe: "readiness",
      checks: {
        email: "configured",
        rateLimit: "persistent",
        turnstile: "disabled",
      },
    });
  });

  it("生产环境缺少持久限流配置时返回 degraded", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.rateLimit).toBe("memory");
  });

  it("开发环境允许使用内存限流", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({
      status: "ok",
      probe: "readiness",
      checks: {
        email: "development",
        rateLimit: "memory",
        turnstile: "disabled",
      },
    });
  });

  it("生产环境缺少邮件服务配置时返回 degraded", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.email).toBe("missing");
  });

  it("生产环境缺少发件人邮箱时返回 degraded", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.email).toBe("misconfigured");
  });

  it("生产环境发件人邮箱格式无效时返回 degraded", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "not-an-email");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.email).toBe("misconfigured");
  });

  it("Turnstile 配置不完整时返回 degraded", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-site-key");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.turnstile).toBe("misconfigured");
  });

  it("持久限流配置不完整时返回 degraded", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const GET = await loadGet();
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks.rateLimit).toBe("misconfigured");
  });
});
