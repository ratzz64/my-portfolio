import { CheckSquare, Square } from 'lucide-react'
import type { JourneyItem } from '../types/content'
import { journey } from '../content/journey'
import { formatDate } from '../lib/content'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Fill } from '../components/ui/Fill'

function Column({ title, items, live }: { title: string; items: JourneyItem[]; live?: boolean }) {
  if (!items.length) return null
  return (
    <div className="bg-bg p-6">
      <h3 className="label flex items-center gap-2 uppercase tracking-[0.12em]">
        {live ? (
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-trace opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-trace" />
          </span>
        ) : (
          <span aria-hidden className="size-2 border border-line-strong" />
        )}
        {title}
      </h3>
      <ul className="mt-5 space-y-4">
        {items.map((it, i) => (
          <li key={i}>
            <p className="font-display text-base font-semibold text-ink">
              <Fill text={it.title} />
              {it.placeholder && <span className="ml-2 align-middle font-mono text-[0.65rem] font-normal text-datum">example</span>}
            </p>
            {it.note && <p className="mt-0.5 text-sm text-muted">{it.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

const cols: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' }

export function Journey() {
  return (
    <Section
      id="journey"
      index="05"
      eyebrow="Learning journey"
      title="What I'm learning right now"
      intro={
        <p>
          A running log of the technologies I'm studying and the skills I'm building. <span className="font-mono text-sm text-faint">Last updated {formatDate(journey.updated)}.</span>
        </p>
      }
    >
      <Reveal>
        <div className={`grid gap-px border border-line bg-line ${cols[[journey.currentlyLearning, journey.recentlyExplored, journey.developing].filter((l) => l.length).length] ?? ""}`}>
          <Column title="Currently learning" items={journey.currentlyLearning} live />
          <Column title="Recently explored" items={journey.recentlyExplored} />
          <Column title="Skills in development" items={journey.developing} />
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <h3 className="label uppercase tracking-[0.12em]">Engineering topics I find interesting</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {journey.topicsOfInterest.map((t) => (
              <li key={t} className="rounded-frame border border-line px-3 py-1.5 text-sm text-ink">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <h3 className="label uppercase tracking-[0.12em]">Goals</h3>
          <ol className="relative mt-4 space-y-0 border-l border-line-strong">
            {journey.goals.map((g, i) => (
              <li key={i} className="relative grid grid-cols-[1fr_auto] items-baseline gap-4 py-3 pl-6">
                <span aria-hidden className="absolute top-[1.15rem] -left-[5px] size-2.5 border border-line-strong bg-bg" />
                <span className="flex items-start gap-2.5 text-ink">
                  {g.done ? <CheckSquare aria-label="Done" className="mt-1 size-4 shrink-0 text-ok" /> : <Square aria-label="Not done yet" className="mt-1 size-4 shrink-0 text-faint" />}
                  <span className={g.done ? 'text-muted line-through decoration-line-strong' : ''}>
                    <Fill text={g.title} />
                    {g.placeholder && <span className="ml-2 font-mono text-[0.65rem] text-datum">example</span>}
                  </span>
                </span>
                <span className="font-mono text-xs whitespace-nowrap text-faint">
                  <Fill text={g.horizon} />
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
