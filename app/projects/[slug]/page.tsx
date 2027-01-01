import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro, ProjectVisual, ProjectLinks, Tags } from "@/components/portfolio-ui"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return portfolio.projects.map(project => ({ slug: project.slug })) }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = portfolio.projects.find(p => p.slug === slug)
  return project ? pageMetadata(project.title, project.summary, "/projects/" + slug) : {}
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = portfolio.projects.find(p => p.slug === slug)
  if (!project) notFound()
  const related = portfolio.projects.filter(p => p.slug !== slug).slice(0, 3)
  return <article className="container inner-page case-page">
    <Link className="text-link back-link" href="/projects"><ArrowLeft size={16} />All projects</Link>
    <PageIntro eyebrow={project.category} title={project.title} description={project.summary} />
    <ProjectLinks project={project} />
    <figure className="case-visual"><ProjectVisual project={project} large />
      <figcaption>{project.image ? "Application interface · project preview" : "System overview · based on project documentation"}</figcaption>
    </figure>
    <div className="case-layout">
      <div className="case-content">
        <section><h2>Problem statement</h2><p>{project.problem}</p></section>
        <section><h2>My solution</h2><p>{project.solution}</p></section>
        <section><h2>Key functionality</h2><ul className="detail-list">{project.features.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>System architecture</h2><ol className="architecture">
          {project.architecture.map((step, index) => <li key={step.label}><span className="step-number">0{index + 1}</span><div><h3>{step.label}</h3><p>{step.detail}</p></div></li>)}
        </ol></section>
        <section><h2>Implementation &amp; engineering decisions</h2>{project.decisions.map(decision => <div className="decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></div>)}</section>
        {project.extraImage && <figure className="extra-visual"><Image src={project.extraImage} alt={project.title + " reports view"} width={1440} height={900} /><figcaption>Reports view · project documentation</figcaption></figure>}
        <section><h2>Known limitations</h2><ul className="detail-list">{project.limitations.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <aside className="case-aside"><h2>Technology stack</h2><Tags items={project.stack} /><ProjectLinks project={project} /></aside>
    </div>
    <section className="content-section related"><div className="section-heading"><h2>Related projects</h2></div>
      <div className="related-links">{related.map(p => <Link href={"/projects/" + p.slug} key={p.slug}>{p.title}<ArrowRight size={16} /></Link>)}</div>
    </section>
  </article>
}
