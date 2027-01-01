import Link from "next/link"
import Image from "next/image"
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Github, Linkedin, Code2, Mail } from "lucide-react"
import { portfolio, type Project, type Experience } from "@/data/portfolio"

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="page-intro"><p className="eyebrow"><span />{eyebrow}</p><h1>{title}</h1><p className="intro-description">{description}</p></div>
}
export function SectionHeading({ eyebrow, title, href, linkText }: { eyebrow: string; title: string; href?: string; linkText?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>
    {href && <Link className="text-link" href={href}>{linkText}<ArrowRight size={17} /></Link>}
  </div>
}
export function ResumeLink() {
  return <a className="button button-outline" href="/resume.pdf" download><ArrowDownToLine size={18} />Download Résumé</a>
}
export function SocialLinks() {
  return <div className="social-links">
    <a href={portfolio.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub<ArrowUpRight size={14} /></a>
    <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn<ArrowUpRight size={14} /></a>
    <a href={portfolio.leetcode} target="_blank" rel="noreferrer"><Code2 size={17} />LeetCode<ArrowUpRight size={14} /></a>
  </div>
}
export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const image = project.image
  return <div className={large ? "project-visual large" : "project-visual"}>
    {image ? <Image src={image} alt={project.imageAlt || project.title + " application interface"} fill sizes={large ? "(max-width: 900px) 100vw, 900px" : "(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 360px"} className="screenshot" /> :
      <div className="visual-diagram">
        <span className="diagram-label">{large ? project.title + " / System overview" : "SYSTEM OVERVIEW"}</span>
        <ol>{project.visual.map((label, index) => <li key={label}>
          <span className="diagram-index">0{index + 1}</span><span>{label}</span>
          {large && <span className="diagram-detail">{project.architecture[index]?.detail}</span>}
        </li>)}</ol>
      </div>}
  </div>
}
export function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links">
    {project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><Github size={16} />Repository<ArrowUpRight size={14} /></a>}
    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo<ArrowUpRight size={15} /></a>}
  </div>
}
export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <Link className="visual-link" href={"/projects/" + project.slug} aria-label={"View " + project.title + " case study"}><ProjectVisual project={project} /></Link>
    <div className="project-card-body">
      <p className="category">{project.category}</p><h3><Link href={"/projects/" + project.slug}>{project.title}</Link></h3>
      <p>{project.summary}</p><Tags items={project.stack} />
      <div className="card-bottom"><Link className="text-link" href={"/projects/" + project.slug}>Case study<ArrowRight size={16} /></Link></div>
      <ProjectLinks project={project} />
    </div>
  </article>
}
export function ExperienceList({ items = portfolio.experience, compact = false }: { items?: Experience[]; compact?: boolean }) {
  return <div className="experience-list">{items.map(item => <article className="experience-row" key={item.company}>
    <div className="experience-date"><span className="timeline-dot" />{item.period}</div>
    <div><p className="category">{item.workplace}</p><h3>{item.company}</h3><p className="role-line">{item.role}</p>
      {!compact && <ul className="detail-list">{item.contributions.map(c => <li key={c}>{c}</li>)}</ul>}
      {!compact && item.url && <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Company website<ArrowUpRight size={15} /></a>}
    </div>
  </article>)}</div>
}
export function SkillGroups({ featured = false }: { featured?: boolean }) {
  const groups = featured ? portfolio.skills.filter(group => ["Programming languages", "Frontend", "Backend", "AI & data science"].includes(group.name)) : portfolio.skills
  return <div className="skill-grid">{groups.map(group => <section className="skill-group" key={group.name}>
    <h3>{group.name}</h3><Tags items={group.items} />
  </section>)}</div>
}
export function ContactCTA() {
  return <section className="contact-cta"><div><p className="eyebrow"><span />Get in touch</p><h2>Let’s connect.</h2>
    <p>For internship opportunities, engineering conversations, or collaboration, I’d be glad to hear from you.</p></div>
    <a className="button button-primary" href={"mailto:" + portfolio.email}><Mail size={18} />Email Vikhyat</a>
  </section>
}
