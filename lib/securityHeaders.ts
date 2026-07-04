type SecurityHeaderOptions = {
  nonce?: string;
  isDevelopment?: boolean;
  turnstileEnabled?: boolean;
};

const TURNSTILE_SOURCE = "https://challenges.cloudflare.com";
const CLOUDFLARE_INSIGHTS_SCRIPT_SOURCE = "https://static.cloudflareinsights.com";
const CLOUDFLARE_INSIGHTS_CONNECT_SOURCE = "https://cloudflareinsights.com";

function getRuntimeOptions(options: SecurityHeaderOptions) {
  return {
    isDevelopment: options.isDevelopment ?? process.env.NODE_ENV === "development",
    turnstileEnabled:
      options.turnstileEnabled ?? Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  };
}

function joinDirective(name: string, values: string[]) {
  return `${name} ${values.join(" ")}`;
}

export function buildContentSecurityPolicy(options: SecurityHeaderOptions = {}) {
  const { isDevelopment, turnstileEnabled } = getRuntimeOptions(options);
  const turnstileSources = turnstileEnabled ? [TURNSTILE_SOURCE] : [];
  const nonceSources = options.nonce ? [`'nonce-${options.nonce}'`] : [];
  const inlineScriptSources = options.nonce && !isDevelopment ? [] : ["'unsafe-inline'"];

  const scriptSources = [
    "'self'",
    ...nonceSources,
    ...inlineScriptSources,
    ...turnstileSources,
    CLOUDFLARE_INSIGHTS_SCRIPT_SOURCE,
    ...(isDevelopment ? ["'unsafe-eval'"] : []),
  ];
  const connectSources = [
    "'self'",
    ...turnstileSources,
    CLOUDFLARE_INSIGHTS_CONNECT_SOURCE,
    ...(isDevelopment
      ? [
          "http://localhost:*",
          "http://127.0.0.1:*",
          "ws://localhost:*",
          "ws://127.0.0.1:*",
        ]
      : []),
  ];
  const frameSources = [
    "'self'",
    ...turnstileSources,
    "https://www.youtube.com",
    "https://www.youtube-nocookie.com",
    "https://player.vimeo.com",
    "https://iframe.videodelivery.net",
  ];

  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "img-src 'self' data: blob: https://images.unsplash.com",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    joinDirective("script-src", scriptSources),
    joinDirective("connect-src", connectSources),
    joinDirective("frame-src", frameSources),
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
  ];

  if (!isDevelopment) {
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
}

export function buildSecurityHeaders(options: SecurityHeaderOptions = {}) {
  return {
    "Content-Security-Policy": buildContentSecurityPolicy(options),
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
}
