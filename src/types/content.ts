/**
 * Content types for the whole site.
 * Every section is generated from data that matches these types,
 * so adding a project, skill or lab note never requires touching a component.
 */

export type ProjectCategory =
  | 'robotics'
  | 'embedded'
  | 'electronics'
  | 'pcb'
  | 'programming'
  | 'automation'
  | 'simulation'

/** Shown as a badge. Leave `status` out entirely if you'd rather not show one. */
export type ProjectStatus = 'completed' | 'in-progress' | 'planned'

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectImage {
  /** Path inside /public (e.g. "images/projects/arm/wiring.webp") or a full URL. */
  src: string
  alt: string
  caption?: string
}

/**
 * The detail page. Every field is optional: sections without content are
 * simply not rendered, so you can document a project gradually.
 * Text fields accept Markdown (bold, lists, links, code, tables).
 */
export interface ProjectDocs {
  overview?: string
  problem?: string
  objectives?: string[]
  hardware?: { name: string; qty?: number; note?: string }[]
  software?: string[]
  circuitDiagrams?: ProjectImage[]
  architecture?: string
  architectureImages?: ProjectImage[]
  implementation?: string
  workingPrinciple?: string
  results?: string
  media?: ProjectImage[]
  /** YouTube/Vimeo embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID */
  videoEmbedUrl?: string
  challenges?: { challenge: string; solution: string }[]
  futureImprovements?: string[]
}

export interface Project {
  /** URL-safe and unique. Becomes /#/projects/<id>. */
  id: string
  title: string
  /** One or two sentences for the card. */
  description: string
  /** First entry is the primary category (used for the thumbnail drawing). */
  categories: ProjectCategory[]
  technologies: string[]
  /** Path inside /public or full URL. Leave out to get an auto-generated drawing. */
  thumbnail?: string
  /** "owner/repo". Enables live repo stats and README on the detail page. */
  repo?: string
  /** Overrides the repo URL if your code lives somewhere else. */
  githubUrl?: string
  demoUrl?: string
  extraLinks?: ProjectLink[]
  featured?: boolean
  status?: ProjectStatus
  /** "YYYY-MM" or "YYYY-MM-DD". Shown on the card and detail page when set. */
  date?: string
  /** Drafts appear only in `npm run dev` or when VITE_SHOW_DRAFTS=true. */
  draft?: boolean
  /** Marks a template entry: shown with a "Placeholder" badge so no one mistakes it for finished work. */
  placeholder?: boolean
  docs?: ProjectDocs
}

export type LabKind =
  | 'electronics'
  | 'arduino'
  | 'sensors'
  | 'microcontroller'
  | 'simulation'
  | 'matlab'
  | 'pcb'
  | 'robotics'
  | 'notes'

export interface LabEntry {
  id: string
  title: string
  kind: LabKind
  date?: string
  /** One-line summary shown when collapsed. */
  summary: string
  /** Markdown body shown when expanded. */
  body?: string
  tags?: string[]
  images?: ProjectImage[]
  repoUrl?: string
  draft?: boolean
  placeholder?: boolean
}

export interface SkillGroup {
  id: string
  title: string
  /** Name of a lucide-react icon registered in src/lib/icons.ts */
  icon: string
  items: { name: string; note?: string }[]
}

export interface JourneyItem {
  title: string
  note?: string
  /** Shows a small "example" marker until you replace the entry. */
  placeholder?: boolean
}

export interface Journey {
  currentlyLearning: JourneyItem[]
  recentlyExplored: JourneyItem[]
  developing: JourneyItem[]
  topicsOfInterest: string[]
  goals: { title: string; horizon: string; done?: boolean; placeholder?: boolean }[]
  /** ISO date shown as "Last updated". */
  updated: string
}

export interface EducationEntry {
  institution: string
  degree: string
  period: string
  location?: string
  details?: string[]
}

export interface ExperienceEntry {
  role: string
  organization: string
  period: string
  points: string[]
}

export interface Achievement {
  title: string
  issuer?: string
  date?: string
  url?: string
}

export interface ResumeData {
  /** Path inside /public, e.g. "resume.pdf". */
  file: string
  education: EducationEntry[]
  experience: ExperienceEntry[]
  certifications: Achievement[]
  achievements: Achievement[]
  /** Project ids to list in the resume summary. */
  highlightedProjects: string[]
}

export interface SocialLink {
  id: 'email' | 'github' | 'linkedin' | 'kaggle' | 'x' | 'youtube' | 'website' | 'researchgate' | 'orcid'
  label: string
  url: string
  /** Text shown next to the icon, e.g. the handle. */
  handle: string
}
