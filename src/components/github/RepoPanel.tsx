import { useState } from 'react'
import { ChevronDown, FileText } from 'lucide-react'
import { fetchReadme, fetchRepo, GitHubError } from '../../lib/github'
import { useAsync } from '../../hooks/useAsync'
import { Markdown } from '../ui/Markdown'
import { GitHubNotice } from './GitHubNotice'
import { RepoCard, RepoCardSkeleton } from './RepoCard'

/**
 * Repository block on a project detail page: live repo card plus the README,
 * loaded on demand (one extra API request, only when the visitor asks).
 */
export function RepoPanel({ repo, readmeOpen = false }: { repo: string; readmeOpen?: boolean }) {
  const meta = useAsync(() => fetchRepo(repo), repo)
  const [showReadme, setShowReadme] = useState(readmeOpen)
  const readme = useAsync(() => fetchReadme(repo), showReadme ? repo : null)

  return (
    <div className="space-y-4">
      {meta.status === 'loading' && <RepoCardSkeleton />}
      {meta.status === 'success' && <RepoCard repo={meta.data} />}
      {meta.status === 'error' && (
        <GitHubNotice title="Live repository details are unavailable right now">
          {meta.error.message}{' '}
          <a className="text-trace underline" href={`https://github.com/${repo}`} target="_blank" rel="noopener noreferrer">
            Open {repo} on GitHub
          </a>
          .
        </GitHubNotice>
      )}

      <button
        type="button"
        onClick={() => setShowReadme((s) => !s)}
        aria-expanded={showReadme}
        className="flex w-full items-center justify-between border border-line px-4 py-3 text-left font-label text-sm font-semibold text-ink transition-colors hover:border-trace"
      >
        <span className="flex items-center gap-2">
          <FileText className="size-4 text-faint" aria-hidden /> README.md
        </span>
        <ChevronDown aria-hidden className={`size-4 text-faint transition-transform ${showReadme ? 'rotate-180' : ''}`} />
      </button>

      {showReadme && (
        <div className="border border-line bg-surface p-5 sm:p-7">
          {readme.status === 'loading' && <p className="font-mono text-sm text-faint">Loading README…</p>}
          {readme.status === 'success' && (
            <Markdown className="max-w-none" repo={repo}>
              {readme.data}
            </Markdown>
          )}
          {readme.status === 'error' && (
            <p className="text-sm text-muted">
              {readme.error instanceof GitHubError && readme.error.kind === 'not-found' ? 'This repository has no README yet.' : readme.error.message}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
