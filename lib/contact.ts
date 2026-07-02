const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 50;
export const EMAIL_MAX = 254;
const MESSAGE_MAX = 2000;
const LOG_MESSAGE_MAX = 180;

export interface ValidatedContactBody {
  name: string;
  email: string;
  message: string;
}

export function isEmailAddress(value: string): boolean {
  const trimmedValue = value.trim();

  return (
    trimmedValue.length > 0 &&
    trimmedValue.length <= EMAIL_MAX &&
    EMAIL_REGEX.test(trimmedValue)
  );
}

export function sanitize(input: string, maxLength: number): string {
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

export function sanitizeLogValue(value: string): string {
  const redacted = value
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .replace(/\b(?:sk|rk|pk)-[A-Za-z0-9_-]{12,}\b/g, "[redacted-secret]")
    .replace(/\b(?:sk|rk|pk|ghp|github_pat|RESEND|re)_[A-Za-z0-9_-]{12,}\b/g, "[redacted-secret]");

  return redacted.length > LOG_MESSAGE_MAX
    ? `${redacted.slice(0, LOG_MESSAGE_MAX)}...`
    : redacted;
}

export function getSafeErrorSummary(error: unknown): { name: string; message: string } {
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

export function validateContactBody(body: unknown): ValidatedContactBody | null {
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
    !isEmailAddress(trimmedEmail)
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
