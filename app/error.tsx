"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { siteConfig } from "@/data/site";
import zhCN from "@/locales/zh-CN";

const ERROR_MESSAGE_MAX = 180;

function getSafeErrorSummary(error: Error & { digest?: string }) {
  return {
    name: error.name || "Error",
    message: sanitizeErrorMessage(error.message || "No message"),
    digest: error.digest,
  };
}

function sanitizeErrorMessage(message: string) {
  const redacted = message
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .replace(/\b(?:sk|rk|pk|ghp|github_pat|RESEND)_[A-Za-z0-9_-]{12,}\b/g, "[redacted-secret]");

  return redacted.length > ERROR_MESSAGE_MAX
    ? `${redacted.slice(0, ERROR_MESSAGE_MAX)}...`
    : redacted;
}

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = zhCN;
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[Error Boundary]", getSafeErrorSummary(error));
    }
  }, [error]);

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-transparent px-4 py-16 text-foreground">
      <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <section className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-2 shadow-glow-lg">
        <div className="rounded-[1.55rem] border border-white/[0.07] bg-card px-6 py-10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-10 sm:py-14">
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary shadow-glow-sm">
            <RefreshCw className="h-8 w-8" aria-hidden="true" />
          </div>
          <p className="mb-3 text-sm font-medium text-primary">{siteConfig.name}</p>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
            {t.error.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-stone-300/80">
            {t.error.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-semibold text-background shadow-glow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-light active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              {t.error.retry}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/10 transition-transform duration-500 group-hover:rotate-45">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.035] px-6 py-3 text-sm font-semibold text-stone-300/80 transition-all duration-300 hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              {t.notFound.backHome}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
