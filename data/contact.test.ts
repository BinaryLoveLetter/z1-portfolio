import { describe, it, expect } from "vitest";
import {
  EMAIL_MAX,
  getSafeErrorSummary,
  isEmailAddress,
  sanitize,
  sanitizeLogValue,
  validateContactBody,
} from "@/lib/contact";

describe("Contact API validation", () => {
  it("accepts valid input", () => {
    const result = validateContactBody({
      name: "Test User",
      email: "test@example.com",
      message: "Hello, this is a test message.",
    });

    expect(result).toEqual({
      name: "Test User",
      email: "test@example.com",
      message: "Hello, this is a test message.",
    });
  });

  it("accepts and trims email with surrounding spaces", () => {
    const result = validateContactBody({
      name: "Test User",
      email: "  test@example.com  ",
      message: "Hello.",
    });

    expect(result?.email).toBe("test@example.com");
  });

  it("accepts and trims name and message with surrounding spaces", () => {
    const result = validateContactBody({
      name: "  Test User  ",
      email: "test@example.com",
      message: "  Hello.  ",
    });

    expect(result).toEqual({
      name: "Test User",
      email: "test@example.com",
      message: "Hello.",
    });
  });

  it("rejects missing fields", () => {
    expect(validateContactBody({})).toBeNull();
    expect(validateContactBody({ name: "A" })).toBeNull();
    expect(validateContactBody({ name: "A", email: "a@b.com" })).toBeNull();
  });

  it("rejects invalid email", () => {
    expect(validateContactBody({ name: "A", email: "invalid", message: "M" })).toBeNull();
    expect(validateContactBody({ name: "A", email: "a@", message: "M" })).toBeNull();
    expect(validateContactBody({ name: "A", email: "@b.com", message: "M" })).toBeNull();
  });

  it("rejects empty strings", () => {
    expect(validateContactBody({ name: "  ", email: "a@b.com", message: "M" })).toBeNull();
    expect(validateContactBody({ name: "A", email: "a@b.com", message: "  " })).toBeNull();
  });

  it("rejects oversized input", () => {
    expect(
      validateContactBody({ name: "A".repeat(51), email: "a@b.com", message: "M" })
    ).toBeNull();
    expect(
      validateContactBody({ name: "A", email: "a@b.com", message: "M".repeat(2001) })
    ).toBeNull();
    expect(
      validateContactBody({ name: "A", email: `${"a".repeat(245)}@example.com`, message: "M" })
    ).toBeNull();
  });

  it("sanitizes HTML characters", () => {
    const result = validateContactBody({
      name: '<script>alert("xss")</script>',
      email: "a@b.com",
      message: "Test <b>bold</b> & 'quote'",
    });

    expect(result).not.toBeNull();
    expect(result!.name).not.toContain("<script>");
    expect(result!.message).toContain("&lt;");
    expect(result!.message).toContain("&amp;");
    expect(result!.message).toContain("&#x27;");
  });

  it("rejects non-object input", () => {
    expect(validateContactBody(null)).toBeNull();
    expect(validateContactBody("string")).toBeNull();
    expect(validateContactBody(123)).toBeNull();
  });

  it("uses the same email max as the route validation module", () => {
    expect(EMAIL_MAX).toBe(254);
  });

  it("复用邮箱格式校验供运行时配置检查使用", () => {
    expect(isEmailAddress("contact@example.com")).toBe(true);
    expect(isEmailAddress(" contact@example.com ")).toBe(true);
    expect(isEmailAddress("not-an-email")).toBe(false);
    expect(isEmailAddress(`${"a".repeat(245)}@example.com`)).toBe(false);
  });
});

describe("Contact API log sanitization", () => {
  it("redacts emails and common secret token formats", () => {
    const value = [
      "user test@example.com",
      "openai sk-abc1234567890secret",
      "resend re_abc1234567890secret",
      "github ghp_abc1234567890secret",
      "legacy RESEND_abc1234567890secret",
    ].join(" ");

    const result = sanitizeLogValue(value);

    expect(result).toContain("[redacted-email]");
    expect(result).not.toContain("test@example.com");
    expect(result).not.toContain("sk-abc1234567890secret");
    expect(result).not.toContain("re_abc1234567890secret");
    expect(result).not.toContain("ghp_abc1234567890secret");
    expect(result).not.toContain("RESEND_abc1234567890secret");
    expect(result.match(/\[redacted-secret\]/g)?.length).toBe(4);
  });

  it("limits long log messages", () => {
    expect(sanitizeLogValue("x".repeat(220))).toHaveLength(183);
  });

  it("summarizes thrown errors without exposing secrets", () => {
    const summary = getSafeErrorSummary(
      new Error("Failed with sk-abc1234567890secret for test@example.com")
    );

    expect(summary.name).toBe("Error");
    expect(summary.message).toContain("[redacted-secret]");
    expect(summary.message).toContain("[redacted-email]");
  });

  it("escapes submitted HTML independently from log redaction", () => {
    const result = sanitize("<b>hello</b>", 20);

    expect(result).toContain("&lt;");
    expect(result).not.toContain("<b>");
  });
});
