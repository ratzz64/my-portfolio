import { ArrowUpRight, Award, Briefcase, Download, FileText, GraduationCap, Medal } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { resume } from '../content/resume'
import { skillGroups } from '../content/skills'
import { asset, getProject } from '../lib/content'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Fill } from '../components/ui/Fill'
import { buttonClass } from '../components/ui/button'
import { PlaceholderBadge } from '../components/ui/Tag'

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="label flex items-center gap-2 border-b border-line pb-3 uppercase tracking-[0.12em]">
        <span className="text-datum">{icon}</span>
        {title}
      </h3>
      <div className="pt-5">{children}</div>
    </div>
  )
}

export function Resume() {
  const highlighted = resume.highlightedProjects.map(getProject).filter((p) => !!p)
  const awards = [...resume.certifications.map((c) => ({ ...c, kind: 'Certification' })), ...resume.achievements.map((a) => ({ ...a, kind: 'Achievement' }))]

  return (
    <Section
      id="resume"
      index="07"
      eyebrow="Resume"
      title="Education, experience and achievements"
      intro={<p>A summary of my background. Download the PDF for the complete, up-to-date version.</p>}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="space-y-12">
          <Block icon={<GraduationCap className="size-4" />} title="Education">
            <ol className="space-y-7">
              {resume.education.map((e, i) => (
                <li key={i} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <p className="font-mono text-xs leading-6 text-faint">
                    <Fill text={e.period} />
                  </p>
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">
                      <Fill text={e.degree} />
                    </p>
                    <p className="text-muted">
                      <Fill text={e.institution} />
                      {e.location && (
                        <>
                          {' · '}
                          <Fill text={e.location} />
                        </>
                      )}
                    </p>
                    {!!e.details?.length && (
                      <ul className="mt-2 space-y-1 text-sm text-muted">
                        {e.details.map((d, j) => (
                          <li key={j} className="flex gap-2.5">
                            <span aria-hidden className="mt-[0.6em] size-1 shrink-0 bg-faint" />
                            <Fill text={d} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          {!!resume.experience.length && (
            <Block icon={<Briefcase className="size-4" />} title="Relevant experience">
              <ol className="space-y-7">
                {resume.experience.map((x, i) => (
                  <li key={i} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <p className="font-mono text-xs leading-6 text-faint">{x.period}</p>
                    <div>
                      <p className="font-display text-lg font-semibold text-ink">{x.role}</p>
                      <p className="text-muted">{x.organization}</p>
                      <ul className="mt-2 space-y-1 text-sm text-muted">
                        {x.points.map((pt, j) => (
                          <li key={j} className="flex gap-2.5">
                            <span aria-hidden className="mt-[0.6em] size-1 shrink-0 bg-faint" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          {!!awards.length && (
            <Block icon={<Award className="size-4" />} title="Certifications and achievements">
              <ul className="grid gap-3 sm:grid-cols-2">
                {awards.map((a, i) => {
                  const body = (
                    <>
                      <span className="flex items-center gap-2 font-mono text-[0.7rem] text-faint uppercase">
                        <Medal className="size-3.5 text-datum" aria-hidden /> {a.kind}
                        {a.date && (
                          <>
                            · <Fill text={a.date} />
                          </>
                        )}
                      </span>
                      <span className="mt-1.5 block font-display font-semibold text-ink">
                        <Fill text={a.title} />
                      </span>
                      {a.issuer && (
                        <span className="block text-sm text-muted">
                          <Fill text={a.issuer} />
                        </span>
                      )}
                    </>
                  )
                  return (
                    <li key={i}>
                      {a.url ? (
                        <a href={a.url} target="_blank" rel="noopener noreferrer" className="block h-full border border-line p-4 transition-colors hover:border-trace">
                          {body}
                        </a>
                      ) : (
                        <div className="h-full border border-line p-4">{body}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </Block>
          )}
        </Reveal>

        <Reveal delay={0.08} className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="crop border border-line-strong bg-surface p-6">
            <FileText className="size-6 text-trace" aria-hidden />
            <p className="mt-4 font-display text-lg font-semibold text-ink">Curriculum vitae</p>
            <p className="mt-1 text-sm text-muted">PDF with full education, skills, projects and contact details.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={asset(resume.file)} download className={buttonClass('primary')}>
                <Download className="size-4" /> Download CV
              </a>
              <a href={asset(resume.file)} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
                View
              </a>
            </div>
          </div>

          <div className="border border-line p-6">
            <h3 className="label uppercase tracking-[0.12em]">Technical skills</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {skillGroups.map((g) => (
                <div key={g.id}>
                  <dt className="font-semibold text-ink">{g.title}</dt>
                  <dd className="text-muted">{g.items.map((i) => i.name).join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>

          {!!highlighted.length && (
            <div className="border border-line p-6">
              <h3 className="label uppercase tracking-[0.12em]">Selected projects</h3>
              <ul className="mt-4 divide-y divide-line">
                {highlighted.map((p) => (
                  <li key={p.id}>
                    <Link to={`/projects/${p.id}`} className="group flex items-center justify-between gap-3 py-2.5 text-sm text-ink hover:text-trace">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="truncate">{p.title}</span>
                        {p.placeholder && <PlaceholderBadge className="shrink-0 scale-90" />}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-faint group-hover:text-trace" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
