import Link from "next/link"
import { portfolio } from "@/data/portfolio"
import { Brand } from "./navigation"

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-inner">
      <div><Brand /><p>Software engineering &amp; practical AI systems.</p></div>
      <nav aria-label="Footer navigation" className="footer-links">
        <Link href="/projects">Projects</Link><Link href="/resume">Résumé</Link><Link href="/contact">Contact</Link>
        <a href={portfolio.github} target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </div>
    <div className="container footer-note">© Vikhyat Agrawal · Jaipur, India</div>
  </footer>
}
