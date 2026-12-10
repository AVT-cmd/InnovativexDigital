const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_RATE_BUCKETS = 2000;
const MAX_JSON_BYTES = 32_768;

// Bounded in-memory sliding window rate limiter (per IP, per route)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function pruneExpiredBuckets(now: number) {
  if (rateBuckets.size < MAX_RATE_BUCKETS) return;
  for (const [k, v] of rateBuckets) {
    if (now > v.resetAt) {
      rateBuckets.delete(k);
    }
  }
  if (rateBuckets.size >= MAX_RATE_BUCKETS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey) rateBuckets.delete(oldestKey);
  }
}

export function checkRateLimit(
  key: string,
  limit = 8,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  pruneExpiredBuckets(now);
  const entry = rateBuckets.get(key);

  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim().slice(0, 64) || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown";
}

export function sanitizeText(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_REGEX.test(email);
}

export function generateReferenceId(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `${prefix}-${stamp}${rand}`;
}

export function validateJsonMutationRequest(
  request: Request
): { ok: true } | { ok: false; status: number; error: string } {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      status: 415,
      error: "Unsupported Media Type. Expected application/json.",
    };
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_JSON_BYTES) {
    return {
      ok: false,
      status: 413,
      error: "Payload too large.",
    };
  }

  const origin = request.headers.get("origin");
  const allowedHosts = new Set(
    [request.headers.get("host"), request.headers.get("x-forwarded-host")]
      .filter(Boolean)
      .map((h) => h!.split(",")[0].trim().toLowerCase())
  );
  if (origin && allowedHosts.size > 0) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (!allowedHosts.has(originHost)) {
        return {
          ok: false,
          status: 403,
          error: "Cross-origin request forbidden.",
        };
      }
    } catch {
      return {
        ok: false,
        status: 403,
        error: "Invalid request origin.",
      };
    }
  }

  return { ok: true };
}

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  "X-Content-Type-Options": "nosniff",
} as const;
