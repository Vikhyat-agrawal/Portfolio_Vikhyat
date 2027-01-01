import type { Metadata } from "next"
import { portfolio } from "@/data/portfolio"

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, portfolio.site).toString()
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: title + " | " + portfolio.name, description, url, type: "website", siteName: portfolio.name + " Portfolio", images: [{ url: "/images/social-preview.png", width: 1200, height: 630, alt: "Vikhyat Agrawal portfolio" }] },
    twitter: { card: "summary_large_image", title: title + " | " + portfolio.name, description, images: ["/images/social-preview.png"] },
  }
}
