import type { SocialLink } from '../types/content'

/**
 * SITE-WIDE SETTINGS. Edit this file first.
 *
 * Anything wrapped in [square brackets] is a placeholder waiting for your
 * details. Placeholders are detected automatically: links that still contain
 * a "[" are shown but not clickable, so nothing broken goes live.
 */
export const site = {
  name: 'MD. RATBIN KHAN ROHAN',
  /** Short form used in the nav bar and footer. */
  shortName: 'Ratbin Khan Rohan',
  initials: 'RKR',
  title: 'Mechatronics Engineering Student',
  institution: 'Khulna University of Engineering & Technology',
  institutionShort: 'KUET',
  location: 'Khulna, Bangladesh',

  /** Shown under your name in the hero. Keep it to two or three sentences. */
  intro:
    'I study Mechatronics Engineering at KUET and build robots and embedded systems. My latest is SPOT, a 3D-printed robot dog that responds to hand gestures and learned to walk in simulation. This site documents what I build, what breaks, and what I learn fixing it.',

  /**
   * Path inside /public (e.g. "images/profile/me.webp") or a full image URL.
   * Currently your GitHub profile photo; it updates when you change it on GitHub.
   */
  profileImage: 'https://avatars.githubusercontent.com/u/187432969?v=4&s=800',

  /** Production URL, used for SEO tags. Update after you deploy. */
  url: 'https://ratzz64.github.io/my-portfolio/',

  /**
   * Your GitHub username. Powers the GitHub section and README loading on
   * project pages. While it is still the placeholder, the GitHub section shows
   * setup instructions instead of calling the API.
   */
  githubUsername: 'ratzz64',

  /** Repos to hide from the GitHub section (forks are hidden automatically). */
  githubExcludeRepos: ['my-portfolio', 'ratzz64', 'redesigned-invention', 'Github-Test'] as string[],

  /** How many repos to show in the GitHub section. */
  githubRepoLimit: 6,

  /**
   * Optional: a Formspree (https://formspree.io) endpoint such as
   * "https://formspree.io/f/abcdwxyz". When empty, the contact form opens the
   * visitor's email app with the message pre-filled instead.
   */
  contactFormEndpoint: '',

  /** Shown as the drawing revision in the hero title block. */
  revision: '2026',
}

/** True while a value still contains a [placeholder]. */
export const isPlaceholder = (value?: string) => !value || value.includes('[') || value.includes('your-github-username')

export const socials: SocialLink[] = [
  { id: 'email', label: 'Email', url: 'mailto:ratbinrhn@gmail.com', handle: 'ratbinrhn@gmail.com' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/ratzz64', handle: 'ratzz64' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ratbin-r-756b27232/', handle: 'Ratbin Rohan' },
  { id: 'x', label: 'X (Twitter)', url: 'https://x.com/ratbin_khan', handle: '@ratbin_khan' },
]

/** Section ids and nav labels, in page order. Remove a line to hide it from the nav. */
export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'Lab' },
  { id: 'journey', label: 'Journey' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const
