// Simple in-memory rate limiter
// In production, use Redis or similar

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt < now) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetIn: number; // seconds
};

export function checkRateLimit(
  identifier: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const key = identifier;

  let entry = rateLimitStore.get(key);

  // Create new entry if doesn't exist or window expired
  if (!entry || entry.resetAt < now) {
    entry = {
      count: 0,
      resetAt: now + windowMs,
    };
    rateLimitStore.set(key, entry);
  }

  const remaining = Math.max(0, maxRequests - entry.count);
  const resetIn = Math.ceil((entry.resetAt - now) / 1000);

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetIn };
  }

  entry.count++;
  return { allowed: true, remaining: remaining - 1, resetIn };
}

// Rate limit tiers
export const RATE_LIMITS = {
  anonymous: { maxRequests: 3, windowMs: 24 * 60 * 60 * 1000 }, // 3 per day
  free: { maxRequests: 10, windowMs: 24 * 60 * 60 * 1000 }, // 10 per day
  paid: { maxRequests: 1000, windowMs: 24 * 60 * 60 * 1000 }, // 1000 per day (essentially unlimited)
};
