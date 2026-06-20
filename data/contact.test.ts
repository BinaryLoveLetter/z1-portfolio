import { describe, it, expect } from "vitest";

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
const NAME_MAX = 50;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 2000;

function validateBody(body: unknown) {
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

  it("accepts and trims email with surrounding spaces", () => {
    const result = validateBody({
      name: "Test User",
      email: "  test@example.com  ",
      message: "Hello.",
    });

    expect(result?.email).toBe("test@example.com");
  });

  it("accepts and trims name and message with surrounding spaces", () => {
    const result = validateBody({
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
    expect(
      validateBody({ name: "A", email: `${"a".repeat(245)}@example.com`, message: "M" })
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
