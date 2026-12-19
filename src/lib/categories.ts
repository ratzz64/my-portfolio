import type { LabKind, ProjectCategory, ProjectStatus } from '../types/content'

/** Filter labels, in the order the filter bar shows them. */
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'robotics', label: 'Robotics' },
  { id: 'embedded', label: 'Embedded systems' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'pcb', label: 'PCB design' },
  { id: 'programming', label: 'Programming' },
  { id: 'automation', label: 'Automation' },
  { id: 'simulation', label: 'MATLAB and simulation' },
]

export const categoryLabel = (id: ProjectCategory) => projectCategories.find((c) => c.id === id)?.label ?? id

export const statusLabel: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  planned: 'Planned',
}

export const labKindLabel: Record<LabKind, string> = {
  electronics: 'Electronics',
  arduino: 'Arduino',
  sensors: 'Sensor test',
  microcontroller: 'Microcontroller',
  simulation: 'Circuit simulation',
  matlab: 'MATLAB',
  pcb: 'PCB design',
  robotics: 'Robotics',
  notes: 'Notes',
}

/** When true, the filter bar hides categories that have no projects yet. */
export const HIDE_EMPTY_FILTERS = true
