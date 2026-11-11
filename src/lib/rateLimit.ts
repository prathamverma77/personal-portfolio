import { NextRequest } from 'next/server';

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const MAX_TRACKED_KEYS = 5000;
const requestLog = new Map<string, number[]>();

/**
 * Extracts the best-effort client IP from standard reverse-proxy headers.
 */
export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp =
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('cf-connecting-ip')?.trim();

  return realIp || 'unknown';
}

/**
 * In-memory sliding-window rate limiter keyed by client identifier (e.g. route + IP).
 */
export function checkRateLimit(key: string, options: RateLimitOptions): RateLimitResult {
  const now = Date.now();
  const windowStart = now - options.windowMs;

  const existing = requestLog.get(key) ?? [];
  const activeTimestamps = existing.filter((ts) => ts > windowStart);

  if (activeTimestamps.length >= options.maxRequests) {
    const oldestInWindow = activeTimestamps[0] ?? now;
    const retryAfterMs = Math.max(oldestInWindow + options.windowMs - now, 1000);
    requestLog.set(key, activeTimestamps);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  activeTimestamps.push(now);
  requestLog.set(key, activeTimestamps);

  // Prune expired keys periodically to keep memory bounded under high cardinality
  if (requestLog.size > MAX_TRACKED_KEYS) {
    for (const [entryKey, timestamps] of requestLog.entries()) {
      const stillActive = timestamps.filter((ts) => ts > windowStart);
      if (stillActive.length === 0) {
        requestLog.delete(entryKey);
      } else {
        requestLog.set(entryKey, stillActive);
      }
      if (requestLog.size <= MAX_TRACKED_KEYS) break;
    }
  }

  return {
    allowed: true,
    remaining: Math.max(options.maxRequests - activeTimestamps.length, 0),
    retryAfterSeconds: 0,
  };
}

