import { describe, it, expect, vi, beforeEach } from "vitest";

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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateBody(body: unknown) {
  if (!body || typeof body !== "object") return null;

  const { name, email, message } = body as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim() || name.length > 50) return null;
  if (typeof email !== "string" || !EMAIL_REGEX.test(email)) return null;
  if (typeof message !== "string" || !message.trim() || message.length > 2000) return null;

  return {
    name: sanitize(name, 50),
    email: sanitize(email, 254),
    message: sanitize(message, 2000),
  };
}

describe("Contact API validation", () => {
  it("accepts valid input", () => {
    const result = validateBody({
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

  it("rejects missing fields", () => {
    expect(validateBody({})).toBeNull();
    expect(validateBody({ name: "A" })).toBeNull();
    expect(validateBody({ name: "A", email: "a@b.com" })).toBeNull();
  });

  it("rejects invalid email", () => {
    expect(validateBody({ name: "A", email: "invalid", message: "M" })).toBeNull();
    expect(validateBody({ name: "A", email: "a@", message: "M" })).toBeNull();
    expect(validateBody({ name: "A", email: "@b.com", message: "M" })).toBeNull();
  });

  it("rejects empty strings", () => {
    expect(validateBody({ name: "  ", email: "a@b.com", message: "M" })).toBeNull();
    expect(validateBody({ name: "A", email: "a@b.com", message: "  " })).toBeNull();
  });

  it("rejects oversized input", () => {
    expect(
      validateBody({ name: "A".repeat(51), email: "a@b.com", message: "M" })
    ).toBeNull();
    expect(
      validateBody({ name: "A", email: "a@b.com", message: "M".repeat(2001) })
    ).toBeNull();
  });

  it("sanitizes HTML characters", () => {
    const result = validateBody({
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
    expect(validateBody(null)).toBeNull();
    expect(validateBody("string")).toBeNull();
    expect(validateBody(123)).toBeNull();
  });
});
