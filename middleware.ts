import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") || "";
  const pathname = request.nextUrl.pathname;

  // 1. Markdown for Agents Content Negotiation
  // Trigger when client sends Accept: text/markdown or format=markdown query param
  const hasMarkdownAccept =
    accept.includes("text/markdown") &&
    (!accept.includes("text/html") || accept.indexOf("text/markdown") < accept.indexOf("text/html"));

  const hasMarkdownParam = request.nextUrl.searchParams.get("format") === "markdown";

  if (hasMarkdownAccept || hasMarkdownParam) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/api/markdown" : `/api/markdown${pathname}`;
    url.searchParams.set("path", pathname);
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-markdown-path", pathname);
    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders
      }
    });
  }

  // Redirect legacy /support?q={search_term_string} template URLs cleanly to canonical /support
  if (pathname === "/support" && request.nextUrl.searchParams.has("q")) {
    return NextResponse.redirect("https://www.lifewiseee.com/support", 301);
  }

  // 2. Normal request flow with enhanced Link & Content-Signal headers
  const response = NextResponse.next();

  const discoveryLinks =
    '</.well-known/api-catalog>; rel="api-catalog", </openapi.json>; rel="service-desc"; type="application/openapi+json", </docs>; rel="service-doc", </llms.txt>; rel="describedby"';

  if (request.nextUrl.search.length > 0) {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    response.headers.set(
      "Link",
      `<https://www.lifewiseee.com${cleanPath}>; rel="canonical", ${discoveryLinks}`
    );
    response.headers.set("X-Robots-Tag", "noindex, follow");
  } else {
    response.headers.set("Link", discoveryLinks);
  }

  response.headers.set("Content-Signal", "ai-train=yes, search=yes, ai-input=yes");
  response.headers.set("Vary", "Accept");

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - api routes (unless markdown is targeted)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - files with extensions (e.g. .png, .ico, .txt, .json, .xml)
     */
    "/((?!api|_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)"
  ]
};

