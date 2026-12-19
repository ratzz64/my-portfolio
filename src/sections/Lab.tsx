import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { LabEntry, LabKind } from '../types/content'
import { labEntries } from '../lib/content'
import { labKindLabel } from '../lib/categories'
import { formatDate } from '../lib/content'
import { Section } from '../components/ui/Section'
import { FilterBar } from '../components/ui/FilterBar'
import { Markdown } from '../components/ui/Markdown'
import { SmartImage } from '../components/ui/SmartImage'
import { PlaceholderBadge, Tag } from '../components/ui/Tag'
import { GitHubIcon } from '../components/ui/SocialIcon'

type Filter = 'all' | LabKind

function LabRow({ entry, n }: { entry: LabEntry; n: number }) {
  const [open, setOpen] = useState(false)
  const [opened, setOpened] = useState(false)
  const expandable = !!(entry.body || entry.images?.length || entry.repoUrl)
  const panelId = `lab-${entry.id}`

  const code = `L-${String(n).padStart(3, '0')}`
  const header = (
    <>
      <span className="hidden font-mono text-xs text-datum sm:block sm:pt-1">{code}</span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-datum sm:hidden">{code}</span>
          <span className="label uppercase tracking-[0.12em]">{labKindLabel[entry.kind]}</span>
          {entry.date && <span className="font-mono text-[0.7rem] text-faint">{formatDate(entry.date)}</span>}
          {entry.placeholder && <PlaceholderBadge />}
        </span>
        <span className="mt-1 block font-display text-lg font-semibold text-ink">{entry.title}</span>
        <span className="mt-1 block text-[0.97rem] text-muted">{entry.summary}</span>
        {!!entry.tags?.length && (
          <span className="mt-3 flex flex-wrap gap-1.5">
            {entry.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </span>
        )}
      </span>
    </>
  )

  return (
    <li className="border-b border-line last:border-b-0">
      {expandable ? (
        <button
          type="button"
          onClick={() => {
            setOpened(true)
            setOpen((o) => !o)
          }}
          aria-expanded={open}
          aria-controls={panelId}
          className="group grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-5 text-left transition-colors hover:bg-surface sm:grid-cols-[4.5rem_1fr_auto] sm:px-6"
        >
          {header}
          <ChevronDown aria-hidden className={`mt-1 size-5 text-faint transition-transform group-hover:text-trace ${open ? 'rotate-180' : ''}`} />
        </button>
      ) : (
        <div className="grid grid-cols-1 gap-x-4 gap-y-1 px-5 py-5 sm:grid-cols-[4.5rem_1fr] sm:px-6">{header}</div>
      )}

      {expandable && (
        <div id={panelId} inert={!open} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="min-h-0 overflow-hidden">
            {opened && (
              <div className="space-y-5 px-5 pb-7 sm:pr-6 sm:pl-[calc(4.5rem+2.5rem)]">
                {entry.body && <Markdown>{entry.body}</Markdown>}
                {!!entry.images?.length && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {entry.images.map((img) => (
                      <figure key={img.src}>
                        <SmartImage src={img.src} alt={img.alt} />
                        {img.caption && <figcaption className="mt-2 text-sm text-faint">{img.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
            )}
            {entry.repoUrl && (
              <a href={entry.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-label text-sm font-semibold text-trace hover:underline">
                <GitHubIcon className="size-4" /> Code and files
              </a>
            )}
          </div>
            )}
          </div>
        </div>
      )}
    </li>
  )
}

export function Lab() {
  const [filter, setFilter] = useState<Filter>('all')

  const options = useMemo(() => {
    const kinds = (Object.keys(labKindLabel) as LabKind[])
      .map((k) => ({ id: k as Filter, label: labKindLabel[k], count: labEntries.filter((e) => e.kind === k).length }))
      .filter((k) => k.count > 0)
    return [{ id: 'all' as Filter, label: 'All entries', count: labEntries.length }, ...kinds]
  }, [])

  const visible = filter === 'all' ? labEntries : labEntries.filter((e) => e.kind === filter)

  return (
    <Section
      id="lab"
      index="04"
      eyebrow="Engineering lab"
      title="Experiments, tests and notes"
      intro={
        <p>
          Not everything is a finished project. This is my lab notebook: sensor tests, microcontroller experiments, circuit simulations, MATLAB work and short technical notes.
        </p>
      }
    >
      <div className="mb-6">
        <FilterBar label="Filter lab entries by type" options={options} value={filter} onChange={setFilter} />
      </div>
      <ul className="border border-line bg-bg">
        {visible.map((e) => (
          <LabRow key={e.id} entry={e} n={labEntries.indexOf(e) + 1} />
        ))}
      </ul>
    </Section>
  )
}
