import { NextRequest, NextResponse } from "next/server";
import { buildSecurityHeaders } from "@/lib/securityHeaders";

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const securityHeaders = buildSecurityHeaders();

  for (const [key, value] of Object.entries(securityHeaders)) {
    requestHeaders.set(key, value);
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value);
  }

  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
