import { NextResponse, type NextRequest } from "next/server";

// VERSION 2: fast, cookie-only decisions. No database calls in here.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  console.log(`[proxy] ${request.method} ${pathname}`);

  // 1. Optimistic auth: no session cookie at all? Don't even render /admin.
  //    (The real check still happens next to the data: see the Server Action in EP 10.)
  if (pathname.startsWith("/admin") && !request.cookies.has("session")) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  // 2. A/B test the about page: sticky cookie, both variants stay static
  if (pathname === "/about") {
    const variant = request.cookies.get("ab-about")?.value ?? (Math.random() < 0.5 ? "a" : "b");
    const res = variant === "b" ? NextResponse.rewrite(new URL("/about-b", request.url)) : NextResponse.next();
    res.cookies.set("ab-about", variant, { maxAge: 60 * 60 * 24 * 30 });
    return res;
  }
  return NextResponse.next();
}

// Only run where it's needed, not on every prefetch and asset
export const config = {
  matcher: ["/about", "/admin/:path*"],
};
