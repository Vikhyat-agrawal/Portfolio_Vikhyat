import { pageMetadata } from "@/lib/seo"
import { PageIntro, ExperienceList, ContactCTA } from "@/components/portfolio-ui"
export const metadata = pageMetadata("Experience", "Professional internship experience in full-stack development and data science.", "/experience")
export default function ExperiencePage() {
  return <div className="container inner-page">
    <PageIntro eyebrow="Professional background" title="Experience" description="Three technical internships across full-stack development, e-commerce and applied data science." />
    <ExperienceList /><div className="contact-section"><ContactCTA /></div>
  </div>
}
