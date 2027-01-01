import { Mail, MapPin } from "lucide-react"
import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro, SocialLinks, ResumeLink } from "@/components/portfolio-ui"
import { ContactForm } from "@/components/contact-form"
import { getSmtpSettings } from "@/lib/smtp"

export const dynamic = "force-dynamic"
export const metadata = pageMetadata("Contact", "Contact Vikhyat Agrawal for software engineering and full-stack internship opportunities.", "/contact")
export default function ContactPage() {
  return <div className="container inner-page">
    <PageIntro eyebrow="Get in touch" title="Let’s connect." description="For software engineering internships, project conversations or collaboration, get in touch using the form or email link." />
    <div className="contact-layout">
      <ContactForm smtpAvailable={Boolean(getSmtpSettings())} email={portfolio.email} />
      <section className="panel contact-panel"><Mail size={24} className="panel-icon" /><h2>Email</h2>
        <a className="email-link" href={"mailto:" + portfolio.email}>{portfolio.email}</a>
        <p className="muted location"><MapPin size={16} />{portfolio.location}</p>
      </section>
    </div>
    <section className="content-section"><h2>Professional profiles</h2><SocialLinks /><div className="contact-resume"><ResumeLink /></div></section>
  </div>
}
