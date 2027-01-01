import { contactSchema } from "@/lib/contact-schema"
import { checkContactRateLimit } from "@/lib/contact-rate-limit"
import { getSmtpSettings, sendContactMessage } from "@/lib/smtp"

export const runtime = "nodejs"
export const maxDuration = 30
const maxBodyBytes = 32 * 1024
const headers = { "Cache-Control": "no-store" }

function reply(status: number, message: string, extra: Record<string, string> = {}) {
  return Response.json({ message }, { status, headers: { ...headers, ...extra } })
}

async function readBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return null
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > maxBodyBytes) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    return JSON.parse(new TextDecoder().decode(bytes)) as unknown
  } catch { return null }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  const host = request.headers.get("host")
  try {
    const url = new URL(origin || "")
    if (!host || !["http:", "https:"].includes(url.protocol) || url.host !== host) return reply(403, "Request not allowed.")
  } catch { return reply(403, "Request not allowed.") }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "Expected a JSON request.")
  }
  if (Number(request.headers.get("content-length") || 0) > maxBodyBytes) return reply(413, "Message is too large.")
  const limit = checkContactRateLimit(request)
  if (!limit.allowed) return reply(429, "Too many attempts. Please try again later.", { "Retry-After": String(limit.retryAfter) })
  const parsed = contactSchema.safeParse(await readBody(request))
  if (!parsed.success) return reply(400, "Please check your name, email and message.")
  if (parsed.data.website) return reply(200, "Message received.")
  const settings = getSmtpSettings()
  if (!settings) return reply(503, "Email delivery is currently unavailable. Please use the email link.")
  try {
    await sendContactMessage(parsed.data, settings)
    return reply(200, "Message sent successfully.")
  } catch {
    return reply(502, "The message could not be sent. Please try again or use the email link.")
  }
}
