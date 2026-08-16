import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteUrl } from "@/lib/env";

export function middleware(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD") return NextResponse.next();
  if (!req.nextUrl.pathname.startsWith("/api/")) return NextResponse.next();

  const origin = req.headers.get("origin");
  if (!origin) return NextResponse.next();
  const allowed = siteUrl();
  try {
    if (new URL(origin).origin !== new URL(allowed).origin && origin !== req.nextUrl.origin) {
      return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
