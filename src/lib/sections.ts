import { navSections } from '../config/site'
import { labEntries, projects } from './content'
import { journey } from '../content/journey'

/**
 * Sections with nothing to show are hidden automatically (page and nav link),
 * so deleting all lab notes, for example, never leaves an empty section behind.
 */
const isEmpty: Record<string, boolean> = {
  projects: projects.length === 0,
  lab: labEntries.length === 0,
  journey: !journey.currentlyLearning.length && !journey.recentlyExplored.length && !journey.developing.length && !journey.goals.length,
}

export const sectionVisible = (id: string) => !isEmpty[id]
export const visibleNavSections = navSections.filter((s) => sectionVisible(s.id))
