import { NextResponse } from "next/server";

/** @type {import('next/server').NextRequest} */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Get token cookie (your token cookie name might be "authToken" or "token" — adjust accordingly)
  const token = request.cookies.get("token")?.value || null;

  // Paths that don't require auth or special redirect handling
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // If user is authenticated and tries to access login or register, redirect to dashboard
  if (token && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Define protected routes that require authentication
  const protectedRoutes = ["/dashboard", "/settings/profile", "/settings","/new-order","/orders","/add-fund"];

  // Check if current path is protected
  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // If route is protected and no token found, redirect to login
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Otherwise allow
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
