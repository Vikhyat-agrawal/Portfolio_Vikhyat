import type { MetadataRoute } from "next"
import { portfolio } from "@/data/portfolio"
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/projects", "/experience", "/credentials", "/contact", "/resume", ...portfolio.projects.map(p => "/projects/" + p.slug)]
  return paths.map(path => ({ url: portfolio.site + path }))
}
