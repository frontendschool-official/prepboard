import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.has("user")) return NextResponse.redirect(new URL("/", request.url));
}

export const config = { matcher: ["/admin/:path*", "/progress"] };
