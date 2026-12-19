import { ArrowDown, Download, Mail } from 'lucide-react'
import { site } from '../config/site'
import { resume } from '../content/resume'
import { about } from '../content/about'
import { asset } from '../lib/content'
import { scrollToSection } from '../hooks/useSectionNav'
import { buttonClass } from '../components/ui/button'
import { CircuitBackground } from '../components/hero/CircuitBackground'
import { ProfileFrame } from '../components/hero/ProfileFrame'


export function Hero() {
  const nameParts = site.name.split(' ')
  const mid = Math.ceil(nameParts.length / 2)

  return (
    <section id="top" aria-label="Introduction" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <CircuitBackground />
      <div className="container-page relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="label flex items-center gap-3 uppercase tracking-[0.14em]">
            <span aria-hidden className="size-1.5 bg-datum" />
            Engineering portfolio · Rev {site.revision}
          </p>

          <h1 className="mt-6 text-[clamp(2.5rem,7vw,4.6rem)] leading-[0.98] font-bold tracking-[-0.025em]">
            <span className="block">{nameParts.slice(0, mid).join(' ')}</span>{' '}
            <span className="block text-muted">{nameParts.slice(mid).join(' ')}</span>
          </h1>

          <p className="mt-6 flex items-center gap-3 font-label text-lg font-semibold text-trace sm:text-xl">
            <span aria-hidden className="h-px w-10 bg-trace" />
            {site.title}
          </p>

          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">
            {site.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollToSection('projects')} className={buttonClass('primary')}>
              Explore my projects <ArrowDown className="size-4" />
            </button>
            <a href={asset(resume.file)} download className={buttonClass('secondary')}>
              <Download className="size-4" /> Download my resume
            </a>
            <button type="button" onClick={() => scrollToSection('contact')} className={buttonClass('ghost')}>
              <Mail className="size-4" /> Contact me
            </button>
          </div>

          <ul aria-label="Focus areas" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-faint">
            {about.heroFocus.map((f, i) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-datum">{String(i + 1).padStart(2, '0')}</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="motion-safe:animate-[frame-in_0.7s_cubic-bezier(0.22,1,0.36,1)_0.1s_both]">
          <ProfileFrame />
        </div>
      </div>
    </section>
  )
}
