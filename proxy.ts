import { NextResponse, type NextRequest } from "next/server";

// Runs before every page request. EP 12 goes deep; for now it just tags the response.
export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  res.headers.set("x-prepboard-proxy", "hit");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
