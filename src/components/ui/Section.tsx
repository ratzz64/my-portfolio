import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  /** Drawing-sheet style index shown before the eyebrow, e.g. "02". */
  index: string
  eyebrow: string
  title: string
  intro?: ReactNode
  children: ReactNode
  className?: string
}

/** Consistent wrapper for every home-page section: anchor, numbered heading, intro. */
export function Section({ id, index, eyebrow, title, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <Reveal>
          <header className={`mb-10 grid gap-5 sm:mb-14 ${intro ? 'md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-end md:gap-12' : 'max-w-3xl'}`}>
            <div>
              <p className="label flex items-center gap-3 uppercase tracking-[0.12em]">
                <span className="font-mono tracking-normal text-datum">{index}</span>
                <span aria-hidden className="h-px w-8 bg-line-strong" />
                {eyebrow}
              </p>
              <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold sm:text-4xl">
                {title}
              </h2>
            </div>
            {intro && <div className="max-w-prose text-muted md:justify-self-end">{intro}</div>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
