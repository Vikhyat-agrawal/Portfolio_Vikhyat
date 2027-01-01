"use client"

import { useState, type FormEvent } from "react"
import { Mail, Send } from "lucide-react"
import { contactSchema } from "@/lib/contact-schema"

export function ContactForm({ smtpAvailable, email }: { smtpAvailable: boolean; email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [notice, setNotice] = useState("")
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    const parsed = contactSchema.safeParse(data)
    if (!parsed.success) {
      setStatus("error")
      setNotice(parsed.error.issues[0]?.message || "Please check your details.")
      return
    }
    if (!smtpAvailable) {
      const body = "Name: " + parsed.data.name + "\nEmail: " + parsed.data.email + "\n\n" + parsed.data.message
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Portfolio contact message") + "&body=" + encodeURIComponent(body)
      setStatus("idle")
      setNotice("Your email app should open with your message.")
      return
    }
    setStatus("sending")
    setNotice("")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })
      const result = await response.json() as { message?: string }
      if (!response.ok) throw new Error(result.message || "Unable to send your message.")
      form.reset()
      setStatus("success")
      setNotice("Your message was sent successfully.")
    } catch (error) {
      setStatus("error")
      setNotice(error instanceof Error ? error.message : "Unable to send your message. Please try again.")
    }
  }
  return <section className="panel contact-form-panel" id="message">
    <h2>Send a message</h2>
    <p>{smtpAvailable ? "Share a few details and I’ll get back to you by email." : "Your email app can send this message directly."}</p>
    <form className="contact-form" action="/api/contact" method="post" onSubmit={handleSubmit}>
      <div className="form-field"><label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={100} required /></div>
      <div className="form-field"><label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
      <div className="form-field"><label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={6} minLength={10} maxLength={5000} required /></div>
      <div className="trap-field" aria-hidden="true"><label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button className="button button-primary" type="submit" disabled={status === "sending"}>
        {smtpAvailable ? <Send size={17} /> : <Mail size={17} />}
        {status === "sending" ? "Sending…" : smtpAvailable ? "Send message" : "Open email app"}
      </button>
      <p className={"form-notice " + status} role="status" aria-live="polite">{notice}</p>
    </form>
  </section>
}
