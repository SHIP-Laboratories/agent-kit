/**
 * Optional: serve Markdown when a client sends "Accept: text/markdown".
 * ntwrk.party does NOT do this (it returns HTML either way). Included because
 * Markdown for agents is part of the AEO checklist.
 *
 * Place at the project root (or src/). For matched paths it rewrites to
 * /md/<path>, which serves the Markdown built from the config.
 * Add "Vary: Accept" so caches keep the HTML and Markdown versions apart.
 */
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("text/markdown")) {
    const url = request.nextUrl.clone();
    url.pathname = "/md" + (url.pathname === "/" ? "" : url.pathname);
    const res = NextResponse.rewrite(url);
    res.headers.set("Vary", "Accept");
    return res;
  }
  const res = NextResponse.next();
  res.headers.append("Vary", "Accept");
  return res;
}

export const config = {
  matcher: ["/", "/((?!_next|api|md|.*\\..*).*)"],
};
