import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { ResumeLink, SocialLinks, SectionHeading, ProjectCard, ExperienceList, SkillGroups, ContactCTA } from "@/components/portfolio-ui"

export const metadata = pageMetadata("Full-Stack & AI Application Developer", portfolio.description, "/")
export default function HomePage() {
  return <>
    <section className="container hero">
      <div className="hero-copy">
        <p className="eyebrow"><span />Software engineering portfolio</p>
        <h1>Vikhyat Agrawal<span className="hero-period">.</span></h1>
        <p className="hero-role">{portfolio.title}</p>
        <p className="hero-description">{portfolio.description}</p>
        <p className="hero-status"><span className="status-dot" />Final-year {portfolio.education.shortDegree} student · Open to SDE internships</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/projects">View Projects<ArrowRight size={18} /></Link>
          <ResumeLink />
        </div>
        <SocialLinks />
      </div>
      <figure className="portrait-card">
        <div className="portrait-image"><Image src="/images/vikhyat-portrait.webp" alt="Vikhyat Agrawal" fill priority sizes="(max-width: 700px) 260px, 340px" /></div>
        <figcaption><span><MapPin size={15} /> Jaipur, India</span><span>VA / 01</span></figcaption>
      </figure>
    </section>
    <section className="highlights-wrap"><div className="container highlights" aria-label="Professional highlights">
      <div><strong>03</strong><span>Technical internships</span></div>
      <div><strong>8.32<span className="metric-suffix">/10</span></strong><span>Academic CGPA</span></div>
      <div><strong>2027</strong><span>Graduation year</span></div>
    </div></section>
    <section className="container content-section">
      <SectionHeading eyebrow="Selected work" title="Featured projects" href="/projects" linkText="All projects" />
      <div className="project-grid">{portfolio.projects.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
    <section className="section-band"><div className="container content-section">
      <SectionHeading eyebrow="Professional background" title="Experience" href="/experience" linkText="View all experience" />
      <ExperienceList compact />
    </div></section>
    <section className="container content-section">
      <SectionHeading eyebrow="Technical toolkit" title="Skills & technologies" href="/about" linkText="About & skills" />
      <SkillGroups featured />
    </section>
    <div className="container contact-section"><ContactCTA /></div>
  </>
}
