import { GitFork, Star } from 'lucide-react'
import { languageColors, type GitHubRepo } from '../../lib/github'
import { GitHubIcon } from '../ui/SocialIcon'

const ago = (iso: string) => {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.round(days / 30)}mo ago`
  return `${Math.round(days / 365)}y ago`
}

export function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col border border-line bg-surface p-5 transition-colors hover:border-trace"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 font-mono text-sm font-medium text-ink group-hover:text-trace">
          <GitHubIcon className="size-4 shrink-0 text-faint" />
          <span className="truncate">{repo.name}</span>
        </span>
        {repo.archived && <span className="label shrink-0 border border-line px-1.5">Archived</span>}
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-sm text-muted">{repo.description || 'No description yet.'}</p>
      {!!repo.topics?.length && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((t) => (
            <span key={t} className="font-mono text-[0.7rem] text-trace">
              #{t}
            </span>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[0.72rem] text-faint">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-full" style={{ background: languageColors[repo.language] ?? 'var(--c-faint)' }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1" aria-label={`${repo.stargazers_count} stars`}>
          <Star className="size-3.5" aria-hidden /> {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1" aria-label={`${repo.forks_count} forks`}>
          <GitFork className="size-3.5" aria-hidden /> {repo.forks_count}
        </span>
        <span className="ml-auto">Updated {ago(repo.pushed_at)}</span>
      </div>
    </a>
  )
}

export function RepoCardSkeleton() {
  return (
    <div aria-hidden className="h-full animate-pulse border border-line bg-surface p-5">
      <div className="h-4 w-1/2 bg-raised" />
      <div className="mt-4 h-3 w-full bg-raised" />
      <div className="mt-2 h-3 w-4/5 bg-raised" />
      <div className="mt-6 h-3 w-1/3 bg-raised" />
    </div>
  )
}
