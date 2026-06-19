import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 50;
const MESSAGE_MAX = 2000;
const RATE_LIMIT_WINDOW = 60_000;
const RATE_LIMIT_MAX = 5;

const rateLimitMap = new Map<string, { count: number; startTime: number }>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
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

function validateBody(body: unknown): {
  name: string;
  email: string;
  message: string;
} | null {
  if (!body || typeof body !== "object") return null;

  const { name, email, message } = body as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim() || name.length > NAME_MAX) return null;
  if (typeof email !== "string" || !EMAIL_REGEX.test(email)) return null;
  if (typeof message !== "string" || !message.trim() || message.length > MESSAGE_MAX) return null;

  return {
    name: sanitize(name, NAME_MAX),
    email: sanitize(email, 254),
    message: sanitize(message, MESSAGE_MAX),
  };
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "请求过于频繁，请稍后再试" },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "请求格式错误" },
      { status: 400 }
    );
  }

  const validated = validateBody(body);
  if (!validated) {
    return NextResponse.json(
      { error: "请填写有效的姓名、邮箱和留言内容" },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    if (process.env.NODE_ENV === "development") {
      console.log("[Contact API] 开发模式 — 未配置 RESEND_API_KEY，消息内容：", {
        name: validated.name,
        email: validated.email,
        message: validated.message.substring(0, 100) + "...",
      });
      return NextResponse.json({ success: true, mode: "development" });
    }

    return NextResponse.json(
      { error: "邮件服务未配置" },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);

    await resend.emails.send({
      from: "BinaryLoveLetter Contact <onboarding@resend.dev>",
      to: [siteConfig.email],
      replyTo: validated.email,
      subject: `来自 ${validated.name} 的联系消息`,
      text: [
        `姓名：${validated.name}`,
        `邮箱：${validated.email}`,
        "",
        validated.message,
      ].join("\n"),
      html: [
        `<h3>新的联系消息</h3>`,
        `<p><strong>姓名：</strong>${validated.name}</p>`,
        `<p><strong>邮箱：</strong><a href="mailto:${validated.email}">${validated.email}</a></p>`,
        `<hr style="border-color:#333;margin:16px 0" />`,
        `<p style="white-space:pre-wrap">${validated.message}</p>`,
      ].join(""),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Contact API] 邮件发送失败：", error);
    return NextResponse.json(
      { error: "邮件发送失败，请稍后重试" },
      { status: 500 }
    );
  }
}
