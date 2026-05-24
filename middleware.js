import { NextResponse } from "next/server";

export function middleware(request) {
  const { nextUrl, headers } = request;
  const userAgent = headers.get("user-agent") || "";

  // 1. App Store URL
  const appStoreUrl = "https://apps.apple.com/in/app/ostello/id6451157739";

  // 2. iOS device check (Simplified Regex)
  const isIOSDevice = /iPhone|iPad|iPod/i.test(userAgent);

  // 3. Normalize path for comparison (handling casing)
  const pathname = nextUrl.pathname.toLowerCase().replace(/\/$/, "");

  // 4. Redirect Logic
  // We don't need allowedPaths.includes here because the 'matcher' below
  // already filters the requests for us.
  if (isIOSDevice && nextUrl.searchParams.has("id")) {
    const response = NextResponse.redirect(appStoreUrl, 307);

    // Help fix BFCache issues by ensuring we don't store the redirect
    // in a way that breaks the back button flow
    response.headers.set("Cache-Control", "no-cache");

    return response;
  }

  return NextResponse.next();
}

// Optimized Matcher:
// Added :path* to catch sub-routes and used a single lowercase entry where possible
export const config = {
  matcher: [
    "/institute/:path*",
    "/shorts/:path*",
    "/plan/:path*",
    "/freecourse/:path*",
    "/explore/:path*",
    "/Explore/:path*",
  ],
};
