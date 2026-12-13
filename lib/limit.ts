// Best-effort limit per visitor, so a public link can't burn through paid API credits.
// Counts live in memory, so each server instance keeps its own tally.

export function makeLimiter(perHour: number) {
  const hits = new Map<string, number[]>();
  return function allow(visitor: string) {
    const now = Date.now(), hour = 3600000;
    const recent = (hits.get(visitor) || []).filter((t) => now - t < hour);
    if (recent.length >= perHour) {
      hits.set(visitor, recent);
      return false;
    }
    recent.push(now);
    hits.set(visitor, recent);
    if (hits.size > 5000) for (const [v, ts] of hits) if (!ts.some((t) => now - t < hour)) hits.delete(v);
    return true;
  };
}

/** The visitor's address, as Vercel (or a local server) reports it. */
export const visitorOf = (req: Request) =>
  (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
