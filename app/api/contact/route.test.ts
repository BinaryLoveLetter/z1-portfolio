import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const resendMocks = vi.hoisted(() => ({
  send: vi.fn(),
  resendConstructor: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: resendMocks.resendConstructor,
}));

const validBody = {
  name: "Test User",
  email: "test@example.com",
  message: "Hello from the test suite.",
  website: "",
};

function createRequest(
  body: unknown,
  headers: Record<string, string> = {},
  url = "https://lzq0325.icu/api/contact"
) {
  return new NextRequest(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-contact-form": "BinaryLoveLetter",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function loadPost() {
  vi.resetModules();
  const route = await import("./route");
  return route.POST;
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");
    vi.stubEnv("RESEND_FROM_EMAIL", "contact@lzq0325.icu");
    vi.stubEnv("CONTACT_ALLOWED_ORIGINS", "");
    vi.stubEnv("CONTACT_REQUIRE_FORM_HEADER", "");
    vi.stubEnv("CONTACT_RATE_LIMIT_MAX", "");
    vi.stubEnv("CONTACT_RATE_LIMIT_WINDOW_MS", "");
    vi.stubEnv("CONTACT_EMAIL_RATE_LIMIT_MAX", "");
    vi.stubEnv("CONTACT_EMAIL_RATE_LIMIT_WINDOW_MS", "");
    vi.stubEnv("CONTACT_RATE_LIMIT_KEY_SALT", "test-rate-limit-salt");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    resendMocks.send.mockReset().mockResolvedValue({ id: "email-id" });
    resendMocks.resendConstructor.mockReset().mockImplementation(function ResendMock() {
      return {
        emails: {
          send: resendMocks.send,
        },
      };
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("拒绝超过上限的请求体", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(validBody, {
        "content-length": "9000",
      })
    );

    expect(response.status).toBe(413);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("拒绝非 JSON 请求内容类型", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(JSON.stringify(validBody), {
        "content-type": "text/plain",
      })
    );

    expect(response.status).toBe(415);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("生产环境拒绝未允许的跨站来源", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(validBody, {
        origin: "https://evil.example",
      })
    );

    expect(response.status).toBe(403);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("生产环境不信任未配置的当前请求来源", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(
        validBody,
        {
          origin: "http://localhost:3000",
        },
        "http://localhost:3000/api/contact"
      )
    );

    expect(response.status).toBe(403);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("开发环境允许当前请求自身来源，便于本地提交", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const POST = await loadPost();
    const response = await POST(
      createRequest(
        validBody,
        {
          origin: "http://localhost:3000",
        },
        "http://localhost:3000/api/contact"
      )
    );

    expect(response.status).toBe(200);
    expect(resendMocks.send).toHaveBeenCalledTimes(1);
  });

  it("生产环境要求联系表单防护头", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(validBody, {
        "x-contact-form": "",
      })
    );

    expect(response.status).toBe(400);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("拒绝被机器人填写的蜜罐字段", async () => {
    const POST = await loadPost();
    const response = await POST(createRequest({ ...validBody, website: "https://spam.example" }));

    expect(response.status).toBe(400);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("限制同一 IP 高频提交", async () => {
    vi.stubEnv("CONTACT_RATE_LIMIT_MAX", "2");
    vi.stubEnv("CONTACT_EMAIL_RATE_LIMIT_MAX", "50");
    const POST = await loadPost();

    const headers = { "x-forwarded-for": "203.0.113.10" };
    const first = await POST(createRequest({ ...validBody, email: "first@example.com" }, headers));
    const second = await POST(createRequest({ ...validBody, email: "second@example.com" }, headers));
    const third = await POST(createRequest({ ...validBody, email: "third@example.com" }, headers));

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(third.status).toBe(429);
    expect(resendMocks.send).toHaveBeenCalledTimes(2);
  });

  it("限制同一邮箱高频提交", async () => {
    vi.stubEnv("CONTACT_RATE_LIMIT_MAX", "50");
    vi.stubEnv("CONTACT_EMAIL_RATE_LIMIT_MAX", "2");
    const POST = await loadPost();

    const first = await POST(createRequest(validBody, { "x-forwarded-for": "203.0.113.11" }));
    const second = await POST(createRequest(validBody, { "x-forwarded-for": "203.0.113.12" }));
    const third = await POST(createRequest(validBody, { "x-forwarded-for": "203.0.113.13" }));

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(third.status).toBe(429);
    expect(resendMocks.send).toHaveBeenCalledTimes(2);
  });

  it("配置 Upstash Redis REST 后使用持久限流", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example/");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-redis-token");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ result: 1 }, { result: 1 }],
    });
    vi.stubGlobal("fetch", fetchMock);
    const POST = await loadPost();

    const response = await POST(
      createRequest(validBody, { "x-forwarded-for": "203.0.113.20" })
    );

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://redis.example/multi-exec",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer test-redis-token",
          "Content-Type": "application/json",
        }),
      })
    );

    const firstRequestBody = fetchMock.mock.calls[0][1]?.body as string;
    expect(firstRequestBody).toContain("\"INCR\"");
    expect(firstRequestBody).toContain("\"EXPIRE\"");
    expect(firstRequestBody).not.toContain("203.0.113.20");
    expect(firstRequestBody).not.toContain("test@example.com");
    expect(resendMocks.send).toHaveBeenCalledTimes(1);
  });

  it("持久限流命中后拒绝请求", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-redis-token");
    vi.stubEnv("CONTACT_RATE_LIMIT_MAX", "1");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [{ result: 2 }, { result: 1 }],
      })
    );
    const POST = await loadPost();

    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(429);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("持久限流配置不完整时失败关闭", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const POST = await loadPost();

    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(503);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ code: "CONTACT_REDIS_CONFIG_INVALID" })
    );
    expect(fetchMock).not.toHaveBeenCalled();
    expect(resendMocks.send).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("配置 Turnstile 后要求人机验证 token", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-turnstile-site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-turnstile-secret");
    const POST = await loadPost();
    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(400);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("Turnstile 只配置站点密钥时失败关闭", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-turnstile-site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const POST = await loadPost();

    const response = await POST(
      createRequest({ ...validBody, turnstileToken: "valid-token" })
    );

    expect(response.status).toBe(503);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("Turnstile 只配置服务端密钥时失败关闭", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-turnstile-secret");
    const POST = await loadPost();

    const response = await POST(
      createRequest({ ...validBody, turnstileToken: "valid-token" })
    );

    expect(response.status).toBe(503);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("Turnstile 校验通过后发送邮件", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-turnstile-site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-turnstile-secret");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const POST = await loadPost();

    const response = await POST(
      createRequest({ ...validBody, turnstileToken: "valid-token" })
    );

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/siteverify"),
      expect.objectContaining({
        method: "POST",
      })
    );
    expect(resendMocks.send).toHaveBeenCalledTimes(1);
  });

  it("Turnstile 校验失败时不发送邮件", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-turnstile-site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-turnstile-secret");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: false }),
      })
    );
    const POST = await loadPost();

    const response = await POST(
      createRequest({ ...validBody, turnstileToken: "invalid-token" })
    );

    expect(response.status).toBe(403);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("使用环境变量配置的发件人地址", async () => {
    const POST = await loadPost();
    const response = await POST(
      createRequest(validBody, {
        origin: "https://lzq0325.icu",
      })
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(resendMocks.send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "BinaryLoveLetter Contact <contact@lzq0325.icu>",
      })
    );
  });

  it("生产环境缺少发件人地址时失败关闭", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "");
    const POST = await loadPost();
    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(503);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("生产环境拒绝无效发件人地址", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "not-an-email");
    const POST = await loadPost();
    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(503);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("邮件发送失败日志包含稳定事件码并脱敏", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    resendMocks.send.mockRejectedValueOnce(
      new Error("send failed for test@example.com with sk-1234567890123456")
    );
    const POST = await loadPost();

    const response = await POST(createRequest(validBody));

    expect(response.status).toBe(500);
    expect(errorSpy).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        code: "CONTACT_EMAIL_SEND_FAILED",
        message: expect.stringContaining("[redacted-email]"),
      })
    );
    expect(errorSpy.mock.calls[0][1]).toEqual(
      expect.objectContaining({
        message: expect.stringContaining("[redacted-secret]"),
      })
    );
    errorSpy.mockRestore();
  });
});
