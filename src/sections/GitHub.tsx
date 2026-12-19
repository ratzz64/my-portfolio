import { ArrowUpRight } from 'lucide-react'
import { isPlaceholder, site } from '../config/site'
import { fetchUserRepos, GitHubError } from '../lib/github'
import { useAsync } from '../hooks/useAsync'
import { Section } from '../components/ui/Section'
import { buttonClass } from '../components/ui/button'
import { RepoCard, RepoCardSkeleton } from '../components/github/RepoCard'
import { GitHubNotice } from '../components/github/GitHubNotice'
import { GitHubIcon } from '../components/ui/SocialIcon'

function SetupGuide() {
  return (
    <div className="grid gap-px border border-dashed border-line-strong bg-line md:grid-cols-3">
      {[
        ['Set your username', <>Open <code className="font-mono text-trace">src/config/site.ts</code> and set <code className="font-mono text-trace">githubUsername</code>.</>],
        ['Your repos appear here', <>Public, non-fork repositories load automatically, sorted by most recent push.</>],
        ['Link projects to repos', <>Add <code className="font-mono text-trace">repo: 'user/name'</code> to a project for live stats and its README.</>],
      ].map(([title, body], i) => (
        <div key={i} className="bg-bg p-6">
          <span className="font-mono text-xs text-datum">STEP {i + 1}</span>
          <p className="mt-2 font-display font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm text-muted">{body}</p>
        </div>
      ))}
    </div>
  )
}

function RepoGrid() {
  const user = site.githubUsername
  const state = useAsync(() => fetchUserRepos(user), user)

  if (state.status === 'loading' || state.status === 'idle')
    return (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
        {Array.from({ length: Math.min(site.githubRepoLimit, 6) }, (_, i) => (
          <li key={i}>
            <RepoCardSkeleton />
          </li>
        ))}
      </ul>
    )

  if (state.status === 'error') {
    const e = state.error
    return (
      <GitHubNotice title={e instanceof GitHubError && e.kind === 'rate-limit' ? 'GitHub is taking a short break' : "Couldn't load repositories"}>
        {e.message} You can still{' '}
        <a href={`https://github.com/${user}`} className="text-trace underline" target="_blank" rel="noopener noreferrer">
          browse them on GitHub
        </a>
        .
      </GitHubNotice>
    )
  }

  const repos = state.data.filter((r) => !r.fork && !site.githubExcludeRepos.includes(r.name)).slice(0, site.githubRepoLimit)
  if (!repos.length) return <GitHubNotice title="No public repositories yet">Repositories you publish on GitHub will show up here automatically.</GitHubNotice>

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((r) => (
        <li key={r.full_name}>
          <RepoCard repo={r} />
        </li>
      ))}
    </ul>
  )
}

export function GitHub() {
  const configured = !isPlaceholder(site.githubUsername)
  return (
    <Section
      id="github"
      index="06"
      eyebrow="GitHub"
      title="Code, firmware and documentation"
      intro={<p>GitHub is where the source for every project lives: firmware, MATLAB scripts, schematics and READMEs. These are my most recently updated repositories.</p>}
    >
      {configured ? <RepoGrid /> : <SetupGuide />}
      {configured && (
        <div className="mt-8">
          <a href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
            <GitHubIcon className="size-4" /> View all on GitHub <ArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </Section>
  )
}
