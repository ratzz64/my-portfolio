import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types/content'
import { categoryLabel, statusLabel } from '../../lib/categories'
import { formatDate, projectRepoUrl } from '../../lib/content'
import { GitHubIcon } from '../ui/SocialIcon'
import { PlaceholderBadge, Tag } from '../ui/Tag'
import { SmartImage } from '../ui/SmartImage'
import { ProjectThumb } from './ProjectThumb'

const statusDot: Record<NonNullable<Project['status']>, string> = {
  completed: 'bg-ok',
  'in-progress': 'bg-datum',
  planned: 'bg-faint',
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const repoUrl = projectRepoUrl(project)
  const extraTech = project.technologies.length - 4

  return (
    <article className="crop group relative flex h-full flex-col border border-line bg-surface transition-colors hover:border-line-strong">
      <div className="relative overflow-hidden border-b border-line">
        {project.thumbnail ? (
          <SmartImage src={project.thumbnail} alt="" className="border-0 transition-transform duration-500 group-hover:scale-[1.02]" />
        ) : (
          <ProjectThumb category={project.categories[0]} index={index + 1} className="transition-transform duration-500 group-hover:scale-[1.02]" />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {project.placeholder && <PlaceholderBadge />}
          {project.featured && !project.placeholder && (
            <span className="bg-datum px-1.5 py-0.5 font-label text-[0.7rem] font-semibold tracking-[0.12em] text-bg uppercase">Featured</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="label uppercase tracking-[0.12em]">{project.categories.map(categoryLabel).join(' · ')}</p>
          {project.status && (
            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[0.7rem] text-muted">
              <span aria-hidden className={`size-1.5 rounded-full ${statusDot[project.status]}`} />
              {statusLabel[project.status]}
            </span>
          )}
        </div>

        <h3 className="mt-2 text-xl font-semibold">
          {/* Stretched link: the whole card opens the detail page. */}
          <Link to={`/projects/${project.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-trace">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.97rem] text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
          {extraTech > 0 && (
            <li>
              <Tag className="text-faint">+{extraTech}</Tag>
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="relative z-10 flex items-center gap-1">
            {repoUrl && (
              <a href={repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code on GitHub`} className="grid size-8 place-items-center rounded-frame text-muted transition-colors hover:bg-raised hover:text-trace">
                <GitHubIcon className="size-4" />
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="grid size-8 place-items-center rounded-frame text-muted transition-colors hover:bg-raised hover:text-trace">
                <ExternalLink className="size-4" />
              </a>
            )}
            {project.date && <span className="ml-1 font-mono text-[0.7rem] text-faint">{formatDate(project.date)}</span>}
          </div>
          <span aria-hidden className="flex items-center gap-1 font-label text-sm font-semibold text-trace">
            View details <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  )
}
