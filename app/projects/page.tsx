import { portfolio } from "@/data/portfolio"
import { pageMetadata } from "@/lib/seo"
import { PageIntro, ProjectCard } from "@/components/portfolio-ui"
export const metadata = pageMetadata("Projects", "Explore full-stack, real-time, frontend and AI application projects by Vikhyat Agrawal.", "/projects")
export default function ProjectsPage() {
  return <div className="container inner-page">
    <PageIntro eyebrow="Project portfolio" title="Selected engineering work" description="Explore the applications, retrieval systems and interfaces I’ve built, with technical decisions and implementation details for each project." />
    <div className="project-grid">{portfolio.projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
  </div>
}
