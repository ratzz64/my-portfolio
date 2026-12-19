import { ArrowUp } from 'lucide-react'
import { isPlaceholder, site, socials } from '../../config/site'
import { SocialIcon } from '../ui/SocialIcon'

const year = new Date().getFullYear()

export function Footer() {
  const live = socials.filter((s) => !isPlaceholder(s.url))
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-px py-10 sm:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-base font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.title}</p>
        </div>
        <div className="flex items-center gap-2 py-4 sm:py-0">
          {live.map((s) => (
            <a
              key={s.id}
              href={s.url}
              {...(s.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={s.label}
              className="grid size-9 place-items-center rounded-frame border border-line text-muted transition-colors hover:border-trace hover:text-trace"
            >
              <SocialIcon id={s.id} />
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 self-center justify-self-start font-label text-sm font-medium text-muted hover:text-trace sm:justify-self-end"
        >
          Back to top <ArrowUp className="size-4" />
        </button>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-4 font-mono text-[0.72rem] text-faint">
          <span suppressHydrationWarning>© {year} {site.shortName}</span>
          <span>Built with React, TypeScript and Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}
