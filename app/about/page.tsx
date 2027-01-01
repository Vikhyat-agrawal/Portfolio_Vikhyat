import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro, SkillGroups, ContactCTA } from "@/components/portfolio-ui"
export const metadata = pageMetadata("About & Skills", "Education, technical skills and career goals of Vikhyat Agrawal, a full-stack and AI application developer.", "/about")
export default function AboutPage() {
  const education = portfolio.education
  return <div className="container inner-page">
    <PageIntro eyebrow="About me" title="Software engineering, with an AI focus." description={portfolio.description} />
    <div className="about-layout">
      <section className="panel"><p className="eyebrow"><span />Career objective</p><h2>Building for real users</h2>
        <p>I’m a final-year computer science student seeking Software Development Engineer, Software Engineering and Full-Stack Development internship opportunities.</p>
        <p>My work spans responsive web applications, APIs and practical information retrieval systems.</p></section>
      <section className="panel"><p className="eyebrow"><span />Education</p><h2>{education.college}</h2>
        <p>{education.degree}</p><p className="muted">{education.location} · {education.period}</p><p className="education-cgpa">CGPA {education.cgpa}</p></section>
    </div>
    <section className="content-section"><div className="section-heading"><div><p className="eyebrow"><span />Technical toolkit</p><h2>Skills & technologies</h2></div></div><SkillGroups /></section>
    <div className="contact-section"><ContactCTA /></div>
  </div>
}
