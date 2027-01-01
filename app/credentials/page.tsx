import { Award, GraduationCap } from "lucide-react"
import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro } from "@/components/portfolio-ui"
export const metadata = pageMetadata("Credentials", "NPTEL coursework credentials, education and hackathon participation.", "/credentials")
export default function CredentialsPage() {
  return <div className="container inner-page">
    <PageIntro eyebrow="Education & participation" title="Credentials" description="Academic foundations, completed coursework and hackathon participation." />
    <div className="credentials-grid">
      <section className="panel"><GraduationCap className="panel-icon" size={25} /><h2>Education</h2><h3>{portfolio.education.college}</h3><p>{portfolio.education.degree}</p><p className="muted">{portfolio.education.location} · {portfolio.education.period}</p><p>CGPA {portfolio.education.cgpa}</p></section>
      <section className="panel"><Award className="panel-icon" size={25} /><h2>Certifications</h2><ul className="detail-list">{portfolio.credentials.map(c => <li key={c}>{c}</li>)}</ul></section>
      <section className="panel"><h2>Hackathons</h2><ul className="detail-list">{portfolio.hackathons.map(c => <li key={c}>{c}</li>)}</ul><p className="muted">Participation</p></section>
    </div>
  </div>
}
