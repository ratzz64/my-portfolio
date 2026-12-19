import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Skills } from '../sections/Skills'
import { Projects } from '../sections/Projects'
import { Lab } from '../sections/Lab'
import { Journey } from '../sections/Journey'
import { GitHub } from '../sections/GitHub'
import { Resume } from '../sections/Resume'
import { Contact } from '../sections/Contact'
import { ErrorBoundary } from '../components/layout/ErrorBoundary'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { sectionVisible } from '../lib/sections'

/** Section order on the home page. Reorder or remove lines freely (update navSections in site.ts to match). */
const sections = (
  [
  ['About', About],
  ['Skills', Skills],
  ['Projects', Projects],
  ['Lab', Lab],
  ['Journey', Journey],
  ['GitHub', GitHub],
  ['Resume', Resume],
  ['Contact', Contact],
  ] as const
).filter(([label]) => sectionVisible(label.toLowerCase()))

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      {sections.map(([label, Comp]) => (
        <ErrorBoundary key={label} label={`the ${label} section`}>
          <Comp />
        </ErrorBoundary>
      ))}
    </>
  )
}
