type Bucket = { hits: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || now > current.resetAt) {
    buckets.set(key, { hits: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (current.hits >= limit) {
    return { ok: false, remaining: 0 };
  }
  current.hits += 1;
  return { ok: true, remaining: limit - current.hits };
}
