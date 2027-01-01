import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro, ResumeLink, ExperienceList, SkillGroups } from "@/components/portfolio-ui"
export const metadata = pageMetadata("Résumé", "Résumé of Vikhyat Agrawal, full-stack and AI application developer.", "/resume")
export default function ResumePage() {
  return <div className="container inner-page resume-page">
    <PageIntro eyebrow="Professional résumé" title="Vikhyat Agrawal" description={portfolio.title} />
    <div className="no-print"><ResumeLink /></div>
    <section className="content-section"><h2>Education</h2><p>{portfolio.education.degree}</p><p>{portfolio.education.college} · {portfolio.education.period} · CGPA {portfolio.education.cgpa}</p></section>
    <section className="content-section"><h2>Experience</h2><ExperienceList /></section>
    <section className="content-section"><h2>Technical skills</h2><SkillGroups /></section>
    <section className="content-section"><h2>Certifications</h2><ul className="detail-list">{portfolio.credentials.map(c => <li key={c}>{c}</li>)}</ul></section>
  </div>
}
