// shortcut: in-memory per instance serverless, jadi hanya pengaman dasar; pakai Vercel Firewall/Upstash untuk limit yang ketat.
const WINDOW_MS = 60_000;
const MAX_REQ = 10;
const hits = new Map<string, number[]>();

export function rateLimited(req: Request): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return recent.length > MAX_REQ;
}
