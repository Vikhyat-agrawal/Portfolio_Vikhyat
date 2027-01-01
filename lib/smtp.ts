import nodemailer from "nodemailer"
import { z } from "zod"
import { portfolio } from "@/data/portfolio"
import type { ContactInput } from "./contact-schema"

const email = z.string().email().refine(value => !/[\r\n]/.test(value))
const settingsSchema = z.object({
  host: z.string().min(1),
  port: z.coerce.number().int().min(1).max(65535),
  user: z.string().min(1),
  pass: z.string().min(1),
  from: email,
  to: email,
  secure: z.boolean(),
  allowLocalPlaintext: z.boolean(),
})

export function getSmtpSettings() {
  const port = process.env.SMTP_PORT || "587"
  const secureSetting = process.env.SMTP_SECURE
  if (secureSetting && secureSetting !== "true" && secureSetting !== "false") return null
  const host = process.env.SMTP_HOST || ""
  const local = ["localhost", "127.0.0.1", "::1"].includes(host.toLowerCase())
  const parsed = settingsSchema.safeParse({
    host,
    port,
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from: process.env.SMTP_FROM || process.env.SMTP_USER || "",
    to: process.env.CONTACT_EMAIL || portfolio.email,
    secure: secureSetting ? secureSetting === "true" : Number(port) === 465,
    allowLocalPlaintext: local && process.env.SMTP_ALLOW_INSECURE_LOCAL === "true",
  })
  return parsed.success ? parsed.data : null
}

export async function sendContactMessage(input: ContactInput, settings: NonNullable<ReturnType<typeof getSmtpSettings>>) {
  const transport = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    requireTLS: !settings.secure && !settings.allowLocalPlaintext,
    auth: { user: settings.user, pass: settings.pass },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  })
  try {
    await transport.sendMail({
      from: { name: "Vikhyat Agrawal Portfolio", address: settings.from },
      to: settings.to,
      replyTo: { name: input.name, address: input.email },
      subject: "Portfolio contact message",
      text: "Name: " + input.name + "\nEmail: " + input.email + "\n\n" + input.message,
    })
  } finally {
    transport.close()
  }
}
