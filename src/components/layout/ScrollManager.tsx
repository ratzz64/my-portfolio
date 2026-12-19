import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { scrollToSection } from '../../hooks/useSectionNav'

/**
 * Scroll behaviour between pages:
 * - Back/forward (POP): return to where the visitor was on that page.
 * - New page: start at the top.
 * - Arriving at "/" with { scrollTo: "projects" } (a section link clicked on
 *   another page): scroll to that section once it has rendered.
 * Changing only the query (?category=…) never moves the page.
 */
export function ScrollManager() {
  const location = useLocation()
  const navigate = useNavigate()
  const navType = useNavigationType()
  const target = (location.state as { scrollTo?: string } | null)?.scrollTo
  const positions = useRef(new Map<string, number>())
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  // Remember the scroll position of the current history entry. A layout effect, so the
  // listener is detached before the next page renders and shrinks the document.
  useLayoutEffect(() => {
    const key = location.key
    const save = () => positions.current.set(key, window.scrollY)
    // A replaced entry (e.g. a filter change) inherits the current position.
    // Not on Back/Forward: that position is about to be restored, not recorded.
    if (navType === 'REPLACE') save()
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key, navType])

  useEffect(() => {
    const pathChanged = lastPath.current !== location.pathname
    lastPath.current = location.pathname

    // Retries for a few frames while the page (or a lazy route) renders.
    const retry = (attempt: () => boolean) => {
      let tries = 0
      const run = () => {
        if (!attempt() && tries++ < 30) requestAnimationFrame(run)
      }
      requestAnimationFrame(run)
    }

    if (target) {
      retry(() => {
        if (!scrollToSection(target)) return false
        // Clear the state so a reload doesn't scroll again.
        navigate(location.pathname + location.search, { replace: true, state: null })
        return true
      })
      return
    }
    if (!pathChanged) return

    const saved = navType === 'POP' ? positions.current.get(location.key) : undefined
    if (saved === undefined) {
      window.scrollTo(0, 0)
      return
    }
    retry(() => {
      if (document.documentElement.scrollHeight - window.innerHeight < saved) return false
      window.scrollTo(0, saved)
      return true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, target])

  return null
}
