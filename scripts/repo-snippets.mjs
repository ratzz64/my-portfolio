// Turns your public GitHub repositories into ready-to-paste project entries.
//
//   npm run repo-snippets -- your-github-username
//
// Writes repo-snippets.txt in the project folder. Open it, copy the entries you
// want into src/content/projects.ts, and correct anything marked "CHECK".
// Nothing on the website changes until you paste something yourself.
import { writeFileSync } from 'node:fs'

const user = process.argv[2]
if (!user || user.startsWith('-')) {
  console.error('Usage: npm run repo-snippets -- <your-github-username>')
  process.exit(1)
}
const API = process.env.GITHUB_API ?? 'https://api.github.com'
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-repo-snippets' }
// Optional, only for this one-off script on your own computer: never put a token in the website.
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const res = await fetch(`${API}/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, { headers })
if (!res.ok) {
  console.error(res.status === 404 ? `GitHub user "${user}" not found.` : `GitHub returned ${res.status}. Try again in a while.`)
  process.exit(1)
}
const repos = (await res.json()).filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== `${user.toLowerCase()}.github.io`)

// Keyword → category guesses (checked against name, description, topics and language).
const rules = [
  ['robotics', /robot|ros2?\b|rover|arm\b|manipulator|quadruped|drone|servo|kinematic|slam|lidar/i],
  ['embedded', /arduino|esp32|esp8266|stm32|avr|atmega|pic\b|microcontroller|firmware|embedded|raspberry|rp2040|iot|freertos/i],
  ['electronics', /circuit|electronic|op-?amp|amplifier|filter|555|sensor|multisim|proteus|ltspice|analog|digital logic/i],
  ['pcb', /pcb|altium|kicad|eagle|easyeda|gerber/i],
  ['automation', /plc|ladder|scada|automation|hmi|tia portal|codesys|industrial/i],
  ['simulation', /matlab|simulink|simulation|simscape|octave|ltspice/i],
]
const guess = (r) => {
  const text = [r.name, r.description, r.language, ...(r.topics ?? [])].join(' ')
  const cats = rules.filter(([, re]) => re.test(text)).map(([c]) => c)
  if (/^(c|c\+\+|python|assembly|matlab|java|javascript|typescript|rust|go)$/i.test(r.language ?? '') || !cats.length) cats.push('programming')
  return [...new Set(cats)]
}
const title = (name) => name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
const id = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

const blocks = repos.map((r) => {
  const generic = /^(robotics|robot|embedded|electronics|automation|simulation|programming|project|university|portfolio)$/i
  const tech = [...new Set([r.language, ...(r.topics ?? []).filter((t) => !generic.test(t)).map((t) => t.replace(/-/g, ' '))].filter(Boolean))]
  return `  {
    id: ${q(id(r.name))},
    title: ${q(title(r.name))}, // CHECK: a clear, human title
    description: ${q(r.description || 'CHECK: one or two sentences on what it does')},
    categories: [${guess(r).map(q).join(', ')}], // CHECK: guessed from the repo
    technologies: [${tech.map(q).join(', ')}], // CHECK: add boards, sensors, tools
    repo: ${q(r.full_name)},${r.homepage ? `\n    demoUrl: ${q(r.homepage)},` : ''}
    date: ${q(r.created_at.slice(0, 7))}, // CHECK: when you built it
    // status: 'completed',
    // featured: true,
    // thumbnail: 'https://raw.githubusercontent.com/${r.full_name}/${r.default_branch}/path/to/photo.jpg',
    // docs: { overview: '...' },  // optional: without docs, the page shows the repo README
  },`
})

const out = `// ${blocks.length} project entries generated from github.com/${user} on ${new Date().toISOString().slice(0, 10)}.
// Copy the ones you want into src/content/projects.ts, directly under:
//   export const projects: Project[] = [
// then fix every line marked CHECK. Forks and archived repos were skipped.

${blocks.join('\n')}
`
writeFileSync('repo-snippets.txt', out)
console.log(`✓ Wrote ${blocks.length} entries to repo-snippets.txt (skipped forks and archived repos).`)
