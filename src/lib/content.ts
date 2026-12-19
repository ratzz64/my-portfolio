import { projects as allProjects } from '../content/projects'
import { labEntries as allLab } from '../content/lab'

/**
 * Drafts are visible while developing (`npm run dev`) or when the build is run
 * with VITE_SHOW_DRAFTS=true (handy for a private preview deployment).
 */
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === 'true'

const published = <T extends { draft?: boolean }>(items: T[]) => items.filter((i) => SHOW_DRAFTS || !i.draft)

/** Featured first, otherwise the order of the content file. */
export const projects = published(allProjects)
  .map((p, i) => ({ p, i }))
  .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || a.i - b.i)
  .map(({ p }) => p)

export const labEntries = published(allLab)

export const getProject = (id: string) => projects.find((p) => p.id === id)

export const projectRepoUrl = (p: { repo?: string; githubUrl?: string }) =>
  p.githubUrl ?? (p.repo ? `https://github.com/${p.repo}` : undefined)

/**
 * Resolves a path inside /public. Paths stay relative ("resume.pdf"): with hash
 * routing the page is always index.html at the site root, so this works on any
 * host or sub-folder, and prerendered HTML matches the browser exactly.
 */
export const asset = (path: string) => {
  if (!path) return path
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return path.replace(/^\.?\//, '')
}

export const formatDate = (date?: string) => {
  if (!date) return ''
  const [y, m, d] = date.split('-').map(Number)
  if (!m) return String(y)
  const dt = new Date(y, m - 1, d || 1)
  return dt.toLocaleDateString('en-GB', d ? { day: 'numeric', month: 'short', year: 'numeric' } : { month: 'short', year: 'numeric' })
}
