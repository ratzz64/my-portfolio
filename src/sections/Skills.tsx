import { skillGroups } from '../content/skills'
import { getIcon } from '../lib/icons'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title="Tools and technologies I work with"
      intro={<p>No percentage bars here. The projects and lab notes below show what I can actually do with each of these.</p>}
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = getIcon(g.icon)
          return (
            <Reveal key={g.id} delay={i * 0.04} className="group bg-bg p-6 transition-colors hover:bg-surface">
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center border border-line-strong text-trace transition-colors group-hover:border-trace">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="font-mono text-xs text-faint">
                  S-{String(i + 1).padStart(2, '0')} · {String(g.items.length).padStart(2, '0')} items
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.name} title={s.note} className="rounded-frame border border-line bg-surface px-2.5 py-1 text-sm text-ink transition-colors group-hover:border-line-strong">
                    {s.name}
                    {s.note && <span className="ml-1.5 text-xs text-faint">· {s.note}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
        <div
          className={`bg-bg p-6 flex-col justify-end ${skillGroups.length % 2 ? 'hidden sm:flex' : 'hidden'} ${
            skillGroups.length % 3 === 0 ? 'lg:hidden' : skillGroups.length % 3 === 1 ? 'lg:col-span-2 lg:flex' : 'lg:flex'
          }`}
        >
          <p className="font-mono text-xs leading-relaxed text-faint">
            // Skills are listed in
            <br />
            // src/content/skills.ts and grow
            <br />
            // as new projects get built.
          </p>
        </div>
      </div>
    </Section>
  )
}
