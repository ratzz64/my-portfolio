import { useMemo, useState } from 'react'
import { useNavigationType, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import type { ProjectCategory } from '../types/content'
import { projects } from '../lib/content'
import { HIDE_EMPTY_FILTERS, projectCategories } from '../lib/categories'
import { Section } from '../components/ui/Section'
import { FilterBar } from '../components/ui/FilterBar'
import { ProjectCard } from '../components/projects/ProjectCard'

type Filter = 'all' | ProjectCategory

export function Projects() {
  // Filter and search are kept in the URL (e.g. /#/?category=pcb), so they survive
  // the Back button and a filtered view can be shared as a link.
  const [params, setParams] = useSearchParams()
  const urlQuery = params.get('q') ?? ''
  // The input keeps its own state so fast typing never drops characters;
  // the URL follows it, and it follows the URL on Back/Forward.
  const [query, setQueryState] = useState(urlQuery)
  const [syncedQuery, setSyncedQuery] = useState(urlQuery)
  const navType = useNavigationType()
  // Our own updates are REPLACE navigations that lag behind typing; only
  // Back/Forward (POP) should overwrite what is in the box.
  if (navType === 'POP' && urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery)
    setQueryState(urlQuery)
  }
  const setParam = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  const setFilter = (f: Filter) => setParam('category', f === 'all' ? '' : f)
  const setQuery = (q: string) => {
    setQueryState(q)
    setParam('q', q)
  }

  const options = useMemo(() => {
    const cats = projectCategories
      .map((c) => ({ ...c, count: projects.filter((p) => p.categories.includes(c.id)).length }))
      .filter((c) => !HIDE_EMPTY_FILTERS || c.count > 0)
    return [{ id: 'all' as Filter, label: 'All projects', count: projects.length }, ...cats]
  }, [])
  const requested = params.get('category')
  const filter: Filter = options.some((o) => o.id === requested) ? (requested as Filter) : 'all'

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (filter === 'all' || p.categories.includes(filter)) &&
        (!q || [p.title, p.description, ...p.technologies].some((s) => s.toLowerCase().includes(q))),
    )
  }, [filter, query])

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured projects"
      title="Things I've designed, built and debugged"
      intro={<p>Each project has a full write-up: the problem, hardware, circuit, implementation, results and what I'd improve next. Filter by discipline or search by part or tool.</p>}
    >
      <div className="mb-8 space-y-4">
        <FilterBar label="Filter projects by category" options={options} value={filter} onChange={setFilter} />
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-faint" aria-live="polite">
            Showing {String(visible.length).padStart(2, '0')} of {String(projects.length).padStart(2, '0')} projects
          </p>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search projects</span>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by part or tool: ESP32, MATLAB…"
              className="w-full rounded-frame border border-line bg-surface py-2 pr-9 pl-9 text-sm text-ink placeholder:text-faint focus:border-trace focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-faint hover:text-ink">
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>


      {visible.length ? (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.id} className="motion-safe:animate-[card-in_0.3s_ease-out_both]">
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="hatch border border-dashed border-line-strong p-10 text-center">
          <p className="font-display text-lg font-semibold">No projects match that yet.</p>
          <p className="mt-1 text-muted">Try another category or clear the search.</p>
          <button
            type="button"
            onClick={() => {
              setQueryState('')
              setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })
            }}
            className="mt-4 font-label text-sm font-semibold text-trace hover:underline"
          >
            Show all projects
          </button>
        </div>
      )}
    </Section>
  )
}
