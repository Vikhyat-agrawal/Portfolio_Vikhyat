import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Navigation } from "@/components/navigation"
import { SiteFooter } from "@/components/site-footer"
import { portfolio } from "@/data/portfolio"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.site),
  title: { default: "Vikhyat Agrawal | Full-Stack & AI Application Developer", template: "%s | Vikhyat Agrawal" },
  description: portfolio.description,
  authors: [{ name: portfolio.name }],
  icons: { icon: "/icon.svg" },
  manifest: "/manifest.json",
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { themeColor: "#f7f6f2" }
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": portfolio.site + "/#person", name: portfolio.name, url: portfolio.site,
      jobTitle: portfolio.title, email: "mailto:" + portfolio.email,
      image: portfolio.site + "/images/vikhyat-portrait.webp",
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "India" },
      sameAs: [portfolio.github, portfolio.linkedin, portfolio.leetcode],
      alumniOf: { "@type": "CollegeOrUniversity", name: portfolio.education.college } },
    { "@type": "WebSite", name: "Vikhyat Agrawal Portfolio", url: portfolio.site, inLanguage: "en-IN" },
  ],
}
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" data-theme="light"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <Navigation />
    <main id="main-content">{children}</main>
    <SiteFooter />
  </body></html>
}
