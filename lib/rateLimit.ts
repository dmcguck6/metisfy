// Simple in-memory rate limiter
// In production, use Redis or similar for distributed rate limiting

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const ipLimits = new Map<string, RateLimitEntry>();
const userDailyLimits = new Map<string, RateLimitEntry>();

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of ipLimits) {
    if (entry.resetAt < now) ipLimits.delete(key);
  }
  for (const [key, entry] of userDailyLimits) {
    if (entry.resetAt < now) userDailyLimits.delete(key);
  }
}, 5 * 60 * 1000);

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetIn: number; // seconds
};

/**
 * Check per-minute rate limit by IP
 * @param ip - Client IP address
 * @param maxPerMinute - Max requests per minute (default: 10)
 */
export function checkIpRateLimit(ip: string, maxPerMinute = 10): RateLimitResult {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const key = `ip:${ip}`;

  const entry = ipLimits.get(key);

  if (!entry || entry.resetAt < now) {
    // New window
    ipLimits.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: maxPerMinute - 1, resetIn: 60 };
  }

  if (entry.count >= maxPerMinute) {
    const resetIn = Math.ceil((entry.resetAt - now) / 1000);
    return { success: false, remaining: 0, resetIn };
  }

  entry.count++;
  return {
    success: true,
    remaining: maxPerMinute - entry.count,
    resetIn: Math.ceil((entry.resetAt - now) / 1000),
  };
}

/**
 * Check daily rate limit for free users
 * @param identifier - User email or IP
 * @param maxPerDay - Max requests per day (default: 50)
 */
export function checkDailyRateLimit(identifier: string, maxPerDay = 50): RateLimitResult {
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000; // 24 hours
  const key = `daily:${identifier}`;

  const entry = userDailyLimits.get(key);

  if (!entry || entry.resetAt < now) {
    // New window
    userDailyLimits.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: maxPerDay - 1, resetIn: 86400 };
  }

  if (entry.count >= maxPerDay) {
    const resetIn = Math.ceil((entry.resetAt - now) / 1000);
    return { success: false, remaining: 0, resetIn };
  }

  entry.count++;
  return {
    success: true,
    remaining: maxPerDay - entry.count,
    resetIn: Math.ceil((entry.resetAt - now) / 1000),
  };
}

/**
 * Get client IP from request headers
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  return "unknown";
}
