import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = process.env.NODE_ENV === "development" ? 100 : 15;

let upstashLimiter: Ratelimit | null = null;
const globalForRateLimit = globalThis as unknown as {
  __genpixelRateLimitBuckets?: Map<string, number[]>;
};
const localBuckets =
  globalForRateLimit.__genpixelRateLimitBuckets ??
  (globalForRateLimit.__genpixelRateLimitBuckets = new Map<string, number[]>());

function getUpstashLimiter(): Ratelimit | null {
  if (upstashLimiter) return upstashLimiter;
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  const redis = new Redis({ url, token });
  upstashLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
    prefix: "genpixel:ratelimit",
  });
  return upstashLimiter;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export async function checkRateLimit(identifier: string): Promise<RateLimitResult> {
  const limiter = getUpstashLimiter();
  if (limiter) {
    const res = await limiter.limit(identifier);
    return {
      allowed: res.success,
      remaining: res.remaining,
      resetAt: res.reset,
    };
  }

  // Local in-memory sliding window fallback
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const timestamps = (localBuckets.get(identifier) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= MAX_REQUESTS) {
    localBuckets.set(identifier, timestamps);
    return {
      allowed: false,
      remaining: 0,
      resetAt: timestamps[0] + WINDOW_MS,
    };
  }

  timestamps.push(now);
  localBuckets.set(identifier, timestamps);
  return {
    allowed: true,
    remaining: MAX_REQUESTS - timestamps.length,
    resetAt: now + WINDOW_MS,
  };
}
