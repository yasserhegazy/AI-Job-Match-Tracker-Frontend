import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith("/api/"),
  );

  if (isPublic) {
    return NextResponse.next();
  }

  // For protected routes, check for token in cookies
  // Note: In Sprint 1, tokens are stored in localStorage (client-side only),
  // so server-side middleware can only do a lightweight check.
  // Full server-side auth validation will be implemented in Sprint 2.
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
