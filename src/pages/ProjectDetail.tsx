import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, ChevronDown, ExternalLink, Info } from 'lucide-react'
import type { Project, ProjectImage } from '../types/content'
import { getProject, formatDate, projectRepoUrl, projects } from '../lib/content'
import { categoryLabel, statusLabel } from '../lib/categories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useGoToSection } from '../hooks/useSectionNav'
import { Markdown } from '../components/ui/Markdown'
import { SmartImage } from '../components/ui/SmartImage'
import { PlaceholderBadge, Tag } from '../components/ui/Tag'
import { GitHubIcon } from '../components/ui/SocialIcon'
import { buttonClass } from '../components/ui/button'
import { ProjectThumb } from '../components/projects/ProjectThumb'
import { RepoPanel } from '../components/github/RepoPanel'
import NotFound from './NotFound'

interface DocSection {
  id: string
  title: string
  body: ReactNode
}

const Figures = ({ images }: { images: ProjectImage[] }) => (
  <div className={`grid grid-cols-1 gap-5 ${images.length > 1 ? 'sm:grid-cols-2' : 'max-w-2xl'}`}>
    {images.map((img) => (
      <figure key={img.src}>
        <SmartImage src={img.src} alt={img.alt} aspect="aspect-[4/3]" className="object-contain" />
        {img.caption && <figcaption className="mt-2 font-mono text-xs [overflow-wrap:anywhere] text-faint">{img.caption}</figcaption>}
      </figure>
    ))}
  </div>
)

const Bullets = ({ items, marker = 'square' }: { items: string[]; marker?: 'square' | 'check' }) => (
  <ul className="max-w-[68ch] space-y-2.5">
    {items.map((it, i) => (
      <li key={i} className="flex gap-3">
        {marker === 'check' ? (
          <span aria-hidden className="mt-[0.35em] size-3.5 shrink-0 border border-line-strong" />
        ) : (
          <span aria-hidden className="mt-[0.2em] font-mono text-xs text-datum">{String(i + 1).padStart(2, '0')}</span>
        )}
        <span className="text-ink">{it}</span>
      </li>
    ))}
  </ul>
)

/** Turns the project's `docs` into numbered sections. Sections with no content are skipped. */
function buildSections(p: Project): DocSection[] {
  const d = p.docs ?? {}
  const repoUrl = projectRepoUrl(p)
  const list: (DocSection | false)[] = [
    !!d.overview && { id: 'overview', title: 'Project overview', body: <Markdown>{d.overview}</Markdown> },
    !!d.problem && { id: 'problem', title: 'Problem statement', body: <Markdown>{d.problem}</Markdown> },
    !!d.objectives?.length && { id: 'objectives', title: 'Objectives', body: <Bullets items={d.objectives} /> },
    !!d.hardware?.length && {
      id: 'hardware',
      title: 'Components and hardware',
      body: (
        <div className="overflow-x-auto border border-line">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-surface font-label text-xs tracking-[0.1em] text-faint uppercase">
              <tr>
                <th scope="col" className="w-12 px-4 py-2.5 font-semibold">#</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Component</th>
                <th scope="col" className="w-16 px-4 py-2.5 font-semibold">Qty</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {d.hardware.map((h, i) => (
                <tr key={i}>
                  <td className="px-4 py-2.5 font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</td>
                  <td className="px-4 py-2.5 text-ink">{h.name}</td>
                  <td className="px-4 py-2.5 font-mono text-ink">{h.qty ?? '–'}</td>
                  <td className="px-4 py-2.5 text-muted">{h.note ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
    !!d.software?.length && {
      id: 'software',
      title: 'Software and technologies',
      body: (
        <ul className="flex flex-wrap gap-2">
          {d.software.map((s) => (
            <li key={s} className="rounded-frame border border-line bg-surface px-3 py-1.5 text-sm text-ink">
              {s}
            </li>
          ))}
        </ul>
      ),
    },
    !!d.circuitDiagrams?.length && { id: 'circuit', title: 'Circuit diagrams', body: <Figures images={d.circuitDiagrams} /> },
    !!(d.architecture || d.architectureImages?.length) && {
      id: 'architecture',
      title: 'System architecture',
      body: (
        <div className="space-y-6">
          {d.architecture && <Markdown>{d.architecture}</Markdown>}
          {!!d.architectureImages?.length && <Figures images={d.architectureImages} />}
        </div>
      ),
    },
    !!d.implementation && { id: 'implementation', title: 'Implementation', body: <Markdown>{d.implementation}</Markdown> },
    !!d.workingPrinciple && { id: 'principle', title: 'Working principle', body: <Markdown>{d.workingPrinciple}</Markdown> },
    !!(d.results || d.media?.length || d.videoEmbedUrl) && {
      id: 'results',
      title: 'Results and demonstrations',
      body: (
        <div className="space-y-6">
          {d.results && <Markdown>{d.results}</Markdown>}
          {d.videoEmbedUrl && (
            <div className="aspect-video w-full border border-line bg-surface">
              <iframe
                src={d.videoEmbedUrl}
                title={`${p.title}: demonstration video`}
                className="size-full"
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {!!d.media?.length && <Figures images={d.media} />}
        </div>
      ),
    },
    !!d.challenges?.length && {
      id: 'challenges',
      title: 'Challenges and solutions',
      body: (
        <ol className="space-y-4">
          {d.challenges.map((c, i) => (
            <li key={i} className="grid border border-line md:grid-cols-2">
              <div className="p-5">
                <p className="label uppercase tracking-[0.12em] text-datum">Challenge {String(i + 1).padStart(2, '0')}</p>
                <p className="mt-2 text-ink">{c.challenge}</p>
              </div>
              <div className="border-t border-line bg-surface p-5 md:border-t-0 md:border-l">
                <p className="label uppercase tracking-[0.12em] text-trace">Solution</p>
                <p className="mt-2 text-ink">{c.solution}</p>
              </div>
            </li>
          ))}
        </ol>
      ),
    },
    !!d.futureImprovements?.length && { id: 'future', title: 'Future improvements', body: <Bullets items={d.futureImprovements} marker="check" /> },
    {
      id: 'repository',
      title: 'GitHub repository',
      // With no write-up yet, the repo's README is shown open, so it serves as the documentation.
      body: p.repo ? (
        <RepoPanel repo={p.repo} readmeOpen={!Object.values(d).some((v) => (Array.isArray(v) ? v.length : !!v))} />
      ) : repoUrl ? (
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
          <GitHubIcon className="size-4" /> View source on GitHub <ArrowUpRight className="size-4" />
        </a>
      ) : (
        <p className="border border-dashed border-line-strong p-5 text-sm text-muted">
          The repository for this project hasn't been linked yet. Add <code className="font-mono text-trace">repo: 'username/repo-name'</code> to this project in{' '}
          <code className="font-mono text-trace">src/content/projects.ts</code> to show live details and the README here.
        </p>
      ),
    },
  ]
  return list.filter((s): s is DocSection => !!s)
}

/** Tracks which documentation section is on screen for the table of contents. */
function useActiveDoc(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (v) setActive(v.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

function Detail({ project }: { project: Project }) {
  useDocumentTitle(project.title, project.description)
  const goToSection = useGoToSection()
  const sections = useMemo(() => buildSections(project), [project])
  const ids = useMemo(() => sections.map((s) => s.id), [sections])
  const active = useActiveDoc(ids)
  const idx = projects.findIndex((p) => p.id === project.id)
  const prev = projects[idx - 1]
  const next = projects[idx + 1]
  const repoUrl = projectRepoUrl(project)

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <article>
      <header className="sheet-grid border-b border-line pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="container-page">
          <button type="button" onClick={() => goToSection('projects')} className="inline-flex items-center gap-2 font-label text-sm font-semibold text-muted hover:text-trace">
            <ArrowLeft className="size-4" /> All projects
          </button>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
            <div className="motion-safe:animate-[card-in_0.45s_ease-out_both]">
              <div className="flex flex-wrap items-center gap-2">
                {project.placeholder && <PlaceholderBadge />}
                <p className="label uppercase tracking-[0.12em]">{project.categories.map(categoryLabel).join(' · ')}</p>
              </div>
              <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[1.05] font-bold tracking-[-0.02em]">{project.title}</h1>
              <p className="mt-5 max-w-[60ch] text-lg text-muted">{project.description}</p>

              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
                {project.status && (
                  <div>
                    <dt className="text-faint">STATUS</dt>
                    <dd className="mt-0.5 text-ink">{statusLabel[project.status]}</dd>
                  </div>
                )}
                {project.date && (
                  <div>
                    <dt className="text-faint">DATE</dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 text-ink">
                      <Calendar className="size-3.5" aria-hidden /> {formatDate(project.date)}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-faint">SECTIONS</dt>
                  <dd className="mt-0.5 text-ink">{String(sections.length).padStart(2, '0')}</dd>
                </div>
              </dl>

              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.technologies.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {repoUrl && (
                  <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
                    <GitHubIcon className="size-4" /> Source code
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
                    <ExternalLink className="size-4" /> Live demo
                  </a>
                )}
                {project.extraLinks?.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
                    {l.label} <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="crop border border-line-strong bg-surface p-2 motion-safe:animate-[frame-in_0.5s_ease-out_0.08s_both]">
              {project.thumbnail ? (
                <SmartImage src={project.thumbnail} alt={`${project.title} preview`} eager />
              ) : (
                <ProjectThumb category={project.categories[0]} index={idx + 1} />
              )}
            </div>
          </div>
        </div>
      </header>

      {project.placeholder && (
        <div className="border-b border-dashed border-datum/40 bg-surface">
          <div className="container-page flex gap-3 py-4 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-datum" aria-hidden />
            <p>
              <strong className="font-semibold text-ink">This is a placeholder entry, not a completed project.</strong> It shows how a documented project looks. Edit it in{' '}
              <code className="font-mono text-trace">src/content/projects.ts</code>.
            </p>
          </div>
        </div>
      )}

      <div className="container-page grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Project sections" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="label uppercase tracking-[0.12em]">Contents</p>
            <ol className="mt-4 space-y-0.5 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jump(s.id)}
                    aria-current={active === s.id ? 'true' : undefined}
                    className={`-ml-px flex w-full gap-3 border-l py-1.5 pl-4 text-left text-sm transition-colors ${
                      active === s.id ? 'border-datum text-ink' : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="space-y-16">
          {/* Contents for small screens (the sidebar version is desktop-only) */}
          <details className="group border border-line bg-surface lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-label text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              Contents · {String(sections.length).padStart(2, '0')} sections
              <ChevronDown aria-hidden className="size-4 text-faint transition-transform group-open:rotate-180" />
            </summary>
            <ol className="border-t border-line px-4 py-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <button type="button" onClick={() => jump(s.id)} className="flex w-full gap-3 py-1.5 text-left text-sm text-muted hover:text-trace">
                    <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </details>

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24">
              <h2 id={`${s.id}-h`} className="mb-6 flex items-baseline gap-4 border-b border-line pb-3 text-2xl font-semibold">
                <span className="font-mono text-sm font-normal text-datum">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>

      <nav aria-label="More projects" className="border-t border-line">
        <div className="container-page grid sm:grid-cols-2">
          {prev ? (
            <Link to={`/projects/${prev.id}`} className="group border-line py-8 sm:border-r sm:pr-8">
              <span className="label flex items-center gap-2 uppercase tracking-[0.12em]">
                <ArrowLeft className="size-3.5" /> Previous project
              </span>
              <span className="mt-2 block font-display text-lg font-semibold text-ink group-hover:text-trace">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block sm:border-r sm:border-line" />
          )}
          {next && (
            <Link to={`/projects/${next.id}`} className="group border-t border-line py-8 text-right sm:border-t-0 sm:pl-8">
              <span className="label flex items-center justify-end gap-2 uppercase tracking-[0.12em]">
                Next project <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-2 block font-display text-lg font-semibold text-ink group-hover:text-trace">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  )
}

export default function ProjectDetail() {
  const { id = '' } = useParams()
  const project = getProject(id)
  if (!project) return <NotFound what="project" />
  // key resets section state (TOC, README toggle) when moving between projects
  return <Detail key={project.id} project={project} />
}
