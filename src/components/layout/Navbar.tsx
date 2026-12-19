import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isPlaceholder, site } from '../../config/site'
import { visibleNavSections as navSections } from '../../lib/sections'
import { useActiveSection, useGoToSection } from '../../hooks/useSectionNav'
import { GitHubIcon } from '../ui/SocialIcon'
import { ThemeToggle } from './ThemeToggle'

const ids = navSections.map((s) => s.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)
  const goTo = useGoToSection()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    goTo(id)
  }

  const goHome = () => {
    setOpen(false)
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
    else navigate('/')
  }

  const github = !isPlaceholder(site.githubUsername) ? `https://github.com/${site.githubUsername}` : null

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ${
        scrolled || open ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
        <button type="button" onClick={goHome} className="group flex items-center gap-3">
          <span aria-hidden className="relative grid size-8 place-items-center border border-line-strong font-mono text-[0.65rem] font-medium text-ink transition-colors group-hover:border-trace">
            {site.initials}
            <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-datum" />
          </span>
          <span className="sr-only font-display text-sm font-semibold tracking-tight text-ink sm:not-sr-only">{site.shortName}</span>
          <span className="sr-only">, back to top</span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {navSections.map((s) => {
            const isActive = active === s.id
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3 py-2 font-label text-sm font-medium transition-colors ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {s.label}
                  <span aria-hidden className={`absolute inset-x-3 -bottom-px h-0.5 bg-datum transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hidden size-9 place-items-center rounded-frame border border-line text-muted transition-colors hover:border-trace hover:text-trace sm:grid">
              <GitHubIcon className="size-4" />
            </a>
          )}
          <ThemeToggle />
          <button
            type="button"
            className="grid size-9 place-items-center rounded-frame border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Collapsible menu: animates grid rows 0fr→1fr (no JS animation library); inert while closed. */}
      <div
        id="mobile-nav"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-200 lg:hidden ${open ? 'grid-rows-[1fr] border-t border-line opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="container-page grid grid-cols-2 gap-px py-3">
            {navSections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  className={`flex w-full items-baseline gap-3 px-2 py-3 text-left font-label text-base font-medium ${active === s.id ? 'text-trace' : 'text-ink'}`}
                >
                  <span className="font-mono text-xs text-datum">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
