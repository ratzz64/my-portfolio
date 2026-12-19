import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
  // Move focus for keyboard and screen-reader users without a second scroll.
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  return true
}

/**
 * Section links work from any page: on the home page they scroll,
 * elsewhere they navigate home first and scroll once it renders.
 */
export function useGoToSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback(
    (id: string) => {
      if (pathname === '/' && scrollToSection(id)) return
      navigate('/', { state: { scrollTo: id } })
    },
    [navigate, pathname],
  )
}

/**
 * Highlights the nav item for the section currently in view: the last section
 * whose top has passed 35% of the viewport height. Nothing is highlighted in the hero.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname !== '/') return
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = ids[ids.length - 1]
      setActive(current)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(raf)
    }
  }, [ids, pathname])

  return pathname === '/' ? active : null
}
