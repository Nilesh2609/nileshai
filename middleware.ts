import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/** Paths people often try that should land on the main chat. */
const REDIRECT_TO_AI = new Set([
  "/chat",
  "/chatai",
  "/terminal",
  "/portfolio-chat",
  "/home",
  "/portfolio",
]);

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (REDIRECT_TO_AI.has(path)) {
    return NextResponse.redirect(new URL("/ai", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/chat", "/chatai", "/terminal", "/portfolio-chat", "/home", "/portfolio"],
};
