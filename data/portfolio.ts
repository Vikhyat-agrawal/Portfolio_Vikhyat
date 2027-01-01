import content from "./portfolio.json"

export type Project = {
  slug: string
  title: string
  category: string
  summary: string
  stack: string[]
  repo?: string
  demo?: string
  image?: string
  imageAlt?: string
  extraImage?: string
  visual: string[]
  problem: string
  solution: string
  features: string[]
  architecture: { label: string; detail: string }[]
  decisions: { title: string; body: string }[]
  limitations: string[]
}
export type Experience = {
  company: string
  role: string
  period: string
  workplace: string
  url?: string
  contributions: string[]
}
export type Portfolio = {
  name: string
  title: string
  location: string
  email: string
  site: string
  github: string
  linkedin: string
  leetcode: string
  description: string
  education: { degree: string; shortDegree: string; college: string; location: string; period: string; cgpa: string }
  experience: Experience[]
  skills: { name: string; items: string[] }[]
  credentials: string[]
  hackathons: string[]
  projects: Project[]
}
export const portfolio: Portfolio = content
