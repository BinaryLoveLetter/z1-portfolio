import { describe, expect, it } from "vitest";
import { buildContentSecurityPolicy, buildSecurityHeaders } from "./securityHeaders";

function getDirective(policy: string, name: string) {
  const directive = policy.split("; ").find((entry) => entry.startsWith(`${name} `));

  expect(directive).toBeDefined();
  return directive as string;
}

describe("security headers", () => {
  it("生产 CSP 使用 nonce 且不允许 inline script", () => {
    const policy = buildContentSecurityPolicy({
      nonce: "YWJj",
      isDevelopment: false,
      turnstileEnabled: false,
    });
    const scriptSrc = getDirective(policy, "script-src");

    expect(scriptSrc).toContain("'self'");
    expect(scriptSrc).toContain("'nonce-YWJj'");
    expect(scriptSrc).toContain("https://static.cloudflareinsights.com");
    expect(scriptSrc).not.toContain("'unsafe-inline'");
    expect(scriptSrc).not.toContain("'unsafe-eval'");
    expect(policy).toContain("upgrade-insecure-requests");
  });

  it("未传 nonce 时允许 Next 静态页所需的 inline script", () => {
    const policy = buildContentSecurityPolicy({
      isDevelopment: false,
      turnstileEnabled: false,
    });
    const scriptSrc = getDirective(policy, "script-src");

    expect(scriptSrc).toContain("'self'");
    expect(scriptSrc).toContain("'unsafe-inline'");
    expect(scriptSrc).toContain("https://static.cloudflareinsights.com");
    expect(scriptSrc).not.toContain("'unsafe-eval'");
    expect(policy).toContain("upgrade-insecure-requests");
  });

  it("开发环境保留 Next HMR 需要的 inline 和 eval 能力", () => {
    const policy = buildContentSecurityPolicy({
      nonce: "YWJj",
      isDevelopment: true,
      turnstileEnabled: false,
    });
    const scriptSrc = getDirective(policy, "script-src");
    const connectSrc = getDirective(policy, "connect-src");

    expect(scriptSrc).toContain("'unsafe-inline'");
    expect(scriptSrc).toContain("'unsafe-eval'");
    expect(connectSrc).toContain("ws://localhost:*");
    expect(policy).not.toContain("upgrade-insecure-requests");
  });

  it("启用 Turnstile 时允许 Cloudflare challenge 资源", () => {
    const policy = buildContentSecurityPolicy({
      nonce: "YWJj",
      isDevelopment: false,
      turnstileEnabled: true,
    });

    expect(getDirective(policy, "script-src")).toContain(
      "https://challenges.cloudflare.com"
    );
    expect(getDirective(policy, "connect-src")).toContain(
      "https://challenges.cloudflare.com"
    );
    expect(getDirective(policy, "frame-src")).toContain(
      "https://challenges.cloudflare.com"
    );
  });

  it("输出统一的基础安全响应头", () => {
    const headers = buildSecurityHeaders({
      nonce: "YWJj",
      isDevelopment: false,
      turnstileEnabled: false,
    });

    expect(headers["Content-Security-Policy"]).toContain("default-src 'self'");
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(headers["X-Frame-Options"]).toBe("DENY");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
  });
});
