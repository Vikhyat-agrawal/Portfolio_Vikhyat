type Entry = { count: number; resetAt: number }
const entries = new Map<string, Entry>()
const windowMs = 10 * 60 * 1000
const maxEntries = 1000

export function checkContactRateLimit(request: Request) {
  // Only trust forwarded addresses on Vercel or behind a configured trusted proxy.
  const trustProxy = process.env.VERCEL === "1" || process.env.CONTACT_TRUST_PROXY === "true"
  const key = trustProxy ? (request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown") : "local"
  const now = Date.now()
  let entry = entries.get(key)
  if (entry && entry.resetAt <= now) {
    entries.delete(key)
    entry = undefined
  }
  if (!entry) {
    for (const [address, value] of entries) if (value.resetAt <= now) entries.delete(address)
    if (entries.size >= maxEntries) return { allowed: false, retryAfter: Math.ceil(windowMs / 1000) }
    entry = { count: 0, resetAt: now + windowMs }
    entries.set(key, entry)
  }
  if (entry.count >= 5) return { allowed: false, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) }
  entry.count++
  return { allowed: true, retryAfter: 0 }
}
