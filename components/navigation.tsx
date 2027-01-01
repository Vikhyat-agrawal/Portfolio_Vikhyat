"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"

const links = [
  ["/", "Home"], ["/about", "About"], ["/projects", "Projects"],
  ["/experience", "Experience"], ["/credentials", "Credentials"], ["/contact", "Contact"],
] as const

function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light"
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#15201f" : "#f8f7f3")
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="Vikhyat Agrawal, home">
    <span className="brand-mark" aria-hidden="true">VA<span>.</span></span>
    <span className="brand-name">Vikhyat Agrawal</span>
  </Link>
}

export function Navigation() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem("portfolio-theme") } catch {}
    const isDark = saved !== "light"
    setDark(isDark)
    applyTheme(isDark)
  }, [])
  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [menuOpen])
  function toggleTheme() {
    const next = !dark
    setDark(next)
    applyTheme(next)
    try { localStorage.setItem("portfolio-theme", next ? "dark" : "light") } catch {}
  }
  return <header className="site-header">
    <div className="container nav-inner">
      <Brand />
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} id="main-navigation" aria-label="Main navigation">
        {links.map(([href, label]) => {
          const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/")
          return <Link key={href} href={href} className={active ? "nav-link active" : "nav-link"} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>
        })}
      </nav>
      <div className="nav-actions">
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
        <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
  </header>
}
