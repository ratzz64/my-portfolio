import { GraduationCap, Hammer, Lightbulb, MapPin } from 'lucide-react'
import { site } from '../config/site'
import { resume } from '../content/resume'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Fill } from '../components/ui/Fill'
import { about } from '../content/about'

const { paragraphs, philosophy: loop, enjoy } = about

export function About() {
  const edu = resume.education[0]
  return (
    <Section id="about" index="01" eyebrow="About me" title={about.heading}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-ink' : undefined}>
              {p}
            </p>
          ))}

          <div className="pt-6">
            <h3 className="label flex items-center gap-2 uppercase tracking-[0.12em]">
              <Lightbulb className="size-3.5 text-datum" /> Engineering philosophy
            </h3>
            <ol className="mt-4 grid grid-cols-2 border border-line sm:grid-cols-4">
              {loop.map((l, i) => (
                <li key={l.step} className={`relative p-4 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''} border-line`}>
                  <span className="font-mono text-xs text-datum">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-1 font-display text-base font-semibold text-ink">{l.step}</p>
                  <p className="mt-0.5 text-sm text-faint">{l.note}</p>
                  {i < loop.length - 1 && (
                    <span aria-hidden className="absolute top-1/2 -right-[7px] z-10 hidden size-3 -translate-y-1/2 rotate-45 border-t border-r border-line-strong bg-bg sm:block" />
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-3 font-mono text-xs text-faint">↻ then repeat, a little better each time</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="crop border border-line bg-surface p-6">
            <h3 className="label flex items-center gap-2 uppercase tracking-[0.12em]">
              <GraduationCap className="size-4 text-datum" /> Academic background
            </h3>
            <p className="mt-4 font-display text-lg font-semibold text-ink">{edu?.degree ?? 'B.Sc. in Mechatronics Engineering'}</p>
            <p className="mt-1 text-muted">
              <Fill text={edu?.institution ?? site.institution} />
            </p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-faint">Period</dt>
              <dd className="text-ink">
                <Fill text={edu?.period} />
              </dd>
              <dt className="flex items-center gap-1 text-faint">
                <MapPin className="size-3.5" /> Based in
              </dt>
              <dd className="text-ink">
                <Fill text={site.location} />
              </dd>
            </dl>
          </div>

          <div className="border border-line bg-surface p-6">
            <h3 className="label flex items-center gap-2 uppercase tracking-[0.12em]">
              <Hammer className="size-4 text-datum" /> What I enjoy building and learning
            </h3>
            <ul className="mt-4 space-y-2.5">
              {enjoy.map((e) => (
                <li key={e} className="flex gap-3 text-[0.97rem] text-muted">
                  <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 bg-trace" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
