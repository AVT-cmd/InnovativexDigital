import { NextResponse, type NextRequest } from "next/server";

const BLOCKED_PATH_PREFIXES = [
  "/.env",
  "/.git",
  "/.aws",
  "/.ssh",
  "/wp-admin",
  "/wp-login",
  "/wp-content",
  "/wp-includes",
  "/xmlrpc.php",
  "/phpinfo",
  "/phpmyadmin",
  "/vendor/phpunit",
];

export function middleware(request: NextRequest) {
  const lowerPath = request.nextUrl.pathname.toLowerCase();

  // Block automated scanner & credential-probe paths at the edge
  if (
    BLOCKED_PATH_PREFIXES.some(
      (prefix) => lowerPath === prefix || lowerPath.startsWith(`${prefix}/`) || lowerPath.startsWith(`${prefix}.`)
    ) ||
    lowerPath.endsWith(".php") ||
    lowerPath.endsWith(".sql") ||
    lowerPath.endsWith(".bak")
  ) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Cache-Control": "public, max-age=3600",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  // Enforce Same-Origin & JSON limits on mutating API routes
  if (lowerPath.startsWith("/api/")) {
    const isBookingAvailabilityGet =
      lowerPath === "/api/strategy-call" && request.method === "GET";

    if (isBookingAvailabilityGet) {
      return NextResponse.next();
    }

    if (!["POST", "OPTIONS"].includes(request.method)) {
      return NextResponse.json(
        { ok: false, error: "Method Not Allowed" },
        {
          status: 405,
          headers: {
            Allow:
              lowerPath === "/api/strategy-call"
                ? "GET, POST, OPTIONS"
                : "POST, OPTIONS",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        }
      );
    }

    const origin = request.headers.get("origin");
    const allowedHosts = new Set(
      [
        request.headers.get("host"),
        request.headers.get("x-forwarded-host"),
        request.nextUrl.host,
      ]
        .filter(Boolean)
        .map((h) => h!.split(",")[0].trim().toLowerCase())
    );
    if (origin && allowedHosts.size > 0) {
      try {
        const originHost = new URL(origin).host.toLowerCase();
        if (!allowedHosts.has(originHost)) {
          return NextResponse.json(
            { ok: false, error: "Forbidden cross-origin request." },
            { status: 403, headers: { "Cache-Control": "no-store" } }
          );
        }
      } catch {
        return NextResponse.json(
          { ok: false, error: "Invalid Origin header." },
          { status: 403, headers: { "Cache-Control": "no-store" } }
        );
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|icon.png|apple-icon.png).*)",
  ],
};
