# MD. RATBIN KHAN ROHAN · Engineering Portfolio

Personal portfolio of a Mechatronics Engineering student: robotics, embedded systems, electronics, PCB design, automation, and the learning that goes with them.

Built with **React 19 · TypeScript · Vite · Tailwind CSS v4 · Lucide**.
Everything you see is generated from a handful of content files, so you can add projects, lab notes and skills without touching a component.

**→ First time? Start with [docs/GETTING-STARTED.md](docs/GETTING-STARTED.md)**: uploading to GitHub, going live, adding your details and your existing repos, and editing later.
**→ Adding a project? [docs/ADDING-A-PROJECT.md](docs/ADDING-A-PROJECT.md)** has the full field reference.

Highlights:
- **Fast and crawlable**: the home page is prerendered to static HTML at build time, so text appears before any JavaScript runs. Animations are plain CSS. Lighthouse (mobile): Performance 92–94, Accessibility 100, Best Practices 100, SEO 100.
- **Safe to edit**: every build checks the content files (duplicate ids, bad categories, malformed repo names or dates, missing images) and stops with a plain-English message before anything broken goes live.
- **Shareable filters**: project category and search live in the URL (`/#/?category=pcb`), and the Back button restores both the filter and your scroll position.

---

## Contents

1. [Quick start](#quick-start)
2. [Project structure](#project-structure)
3. [Making it yours (first-time checklist)](#making-it-yours)
4. [Adding a project](#adding-a-project)
5. [Engineering Lab, skills, learning journey and resume](#other-content)
6. [Connecting your GitHub repositories](#connecting-github)
7. [Deploying](#deploying)
8. [Customising the design](#customising-the-design)

---

## Quick start

Requires **Node.js 20 or newer** (22 recommended, see `.nvmrc`).

```bash
npm install          # install dependencies
npm run dev          # start the dev server at http://localhost:5173
npm run build        # type-check, check content, build to dist/, prerender the home page
npm run preview      # serve the production build locally
npm run typecheck    # TypeScript only
npm run lint         # oxlint
npm run repo-snippets -- <github-username>   # draft project entries from your public repos
```

---

## Project structure

```
├── .github/workflows/deploy.yml   # GitHub Pages deployment (runs on push to main)
├── docs/
│   ├── GETTING-STARTED.md         # upload, go live, personalise, edit
│   ├── ADDING-A-PROJECT.md        # project field reference
│   └── IMAGES.md                  # image sizes and folders
├── scripts/prerender.mjs          # build step: writes the home page HTML into dist/index.html
├── vite.config.ts                 # SEO tags, sitemap/robots, font preloads, content checks
├── index.html                     # SEO / Open Graph tags (filled from src/config/site.ts)
├── public/
│   ├── resume.pdf                 # ← replace with your real CV
│   ├── og-image.png               # social-media preview image (1200 × 630)
│   ├── favicon.svg                # robots.txt and sitemap.xml are generated at build time
│   └── images/
│       ├── profile/               # your photo
│       ├── projects/<project-id>/ # thumbnails, circuits, results
│       └── lab/                   # experiment photos and plots
└── src/
    ├── config/site.ts             # ★ name, intro, links, GitHub username, nav
    ├── content/                   # ★ all site content lives here
    │   ├── about.ts               #   About text, hero focus tags
    │   ├── projects.ts            #   projects + detail-page documentation
    │   ├── lab.ts                 #   Engineering Lab entries
    │   ├── skills.ts              #   skill groups
    │   ├── journey.ts             #   learning journey + goals
    │   └── resume.ts              #   education, experience, certifications
    ├── types/content.ts           # the shape of every content item (with comments)
    ├── lib/                       # categories, GitHub client, icons, helpers
    ├── hooks/                     # theme, section navigation, async loading
    ├── components/                # reusable UI (cards, filters, layout, hero art)
    ├── sections/                  # one file per home-page section
    ├── pages/                     # Home, ProjectDetail, NotFound
    ├── AppShell.tsx               # layout + routes (shared by the browser app and the prerender)
    ├── App.tsx / main.tsx         # browser entry (hydrates the prerendered HTML)
    └── entry-prerender.tsx        # build-time entry used by scripts/prerender.mjs
```

The ★ files are the only ones you need to edit day to day.

---

## Making it yours

Anything in `[square brackets]` is a placeholder. On the live site placeholders show with a dashed yellow underline and placeholder links can't be clicked, so nothing broken goes public. Work through this list:

- [ ] **`src/config/site.ts`**: university, location, intro, `url`, `githubUsername`, and the `socials` (email, GitHub, LinkedIn, YouTube). Delete any social you don't use.
- [ ] **Profile photo**: put it at `public/images/profile/me.webp` (4:5 portrait, ~800 × 1000 px) and set `profileImage: 'images/profile/me.webp'`.
- [ ] **`public/resume.pdf`**: replace with your CV (same file name).
- [ ] **`src/content/resume.ts`**: education, experience, certifications, achievements.
- [ ] **`src/content/projects.ts`**: replace the placeholder projects with your own (see below).
- [ ] **`src/content/lab.ts`** and **`src/content/journey.ts`**: replace the example entries.
- [ ] **About text**: edit `src/content/about.ts`.
- [ ] **`public/og-image.png`**: once your photo is in, take a 1200 × 630 screenshot of the hero and save it here (it's the image shown when your link is shared).

All placeholder projects and lab entries carry `placeholder: true`, which shows a **PLACEHOLDER** badge. Delete that line (or the whole entry) when the content is real.

---

## Adding a project

Open `src/content/projects.ts`, copy an entry, and edit it. A minimal project:

```ts
{
  id: 'line-follower',                       // unique, becomes /#/projects/line-follower
  title: 'Line-following robot',
  description: 'PID-controlled line follower using an IR sensor array and an ATmega328P.',
  categories: ['robotics', 'embedded'],     // first one picks the auto-generated thumbnail drawing
  technologies: ['Arduino', 'C++', 'QTR-8A', 'PID'],
  status: 'completed',                       // 'completed' | 'in-progress' | 'planned' (optional)
  date: '2026-03',                           // 'YYYY-MM' or 'YYYY-MM-DD' (optional)
  featured: true,                            // featured projects are listed first
  repo: 'your-github-username/line-follower',// live repo stats + README on the detail page
  demoUrl: 'https://youtu.be/…',             // optional
  thumbnail: 'images/projects/line-follower/cover.webp', // optional (16:10, ~1200 × 750)
  docs: { /* detail page, see below */ },
},
```

That's it: the card, the category filter counts and the detail page appear automatically. For the complete walkthrough (images, committing from the browser, watching the deploy, fixing errors) see **[docs/ADDING-A-PROJECT.md](docs/ADDING-A-PROJECT.md)**.

**Categories** (used by the filter bar): `robotics`, `embedded`, `electronics`, `pcb`, `programming`, `automation`, `simulation`. Labels live in `src/lib/categories.ts`; empty categories are hidden from the filter bar.

**Detail-page documentation.** Every field in `docs` is optional, and sections without content are simply not shown, so you can document a project gradually. Text fields accept **Markdown** (bold, lists, links, tables, code blocks).

| Field | Section on the page |
| --- | --- |
| `overview` | 01 Project overview |
| `problem` | Problem statement |
| `objectives: string[]` | Objectives |
| `hardware: { name, qty?, note? }[]` | Components and hardware (table) |
| `software: string[]` | Software and technologies |
| `circuitDiagrams: { src, alt, caption? }[]` | Circuit diagrams |
| `architecture`, `architectureImages` | System architecture |
| `implementation` | Implementation (code blocks welcome) |
| `workingPrinciple` | Working principle |
| `results`, `media`, `videoEmbedUrl` | Results and demonstrations |
| `challenges: { challenge, solution }[]` | Challenges and solutions |
| `futureImprovements: string[]` | Future improvements |
| *(from `repo` / `githubUrl`)* | GitHub repository |

The SPOT project (`spot-robot-dog`) fills every field. Use it as the reference, and open `/#/projects/spot-robot-dog` to see the complete layout.

**Images.** Paths are relative to `public/`, so `'images/projects/line-follower/circuit.webp'` means `public/images/projects/line-follower/circuit.webp`. Use WebP or JPEG and keep most images under ~300 KB. A missing image shows a hatched "Image pending" box instead of a broken icon.

**Videos.** For YouTube, use the embed form: `videoEmbedUrl: 'https://www.youtube.com/embed/VIDEO_ID'`.

**Drafts.** Add `draft: true` to keep a project visible in `npm run dev` but hidden on the live site.

---

## Other content

**Engineering Lab** (`src/content/lab.ts`). For experiments that aren't full projects. Each entry has a `kind` (`electronics`, `arduino`, `sensors`, `microcontroller`, `simulation`, `matlab`, `pcb`, `robotics`, `notes`), a one-line `summary`, and an optional Markdown `body`, `images` and `repoUrl`. Entries with a body expand when clicked.

**Skills** (`src/content/skills.ts`). Groups of `{ name, note? }`. No percentages by design. To add a group, copy one; the `icon` must be a key in `src/lib/icons.ts` (add any [Lucide icon](https://lucide.dev/icons) there).

**Learning journey** (`src/content/journey.ts`). Currently learning, recently explored, skills in development, topics, and goals (`done: true` ticks a goal off). Update `updated` whenever you edit it.

**Resume** (`src/content/resume.ts`). Empty arrays are fine. `highlightedProjects` lists project ids to show in the resume sidebar.

**Contact form.** By default it opens the visitor's email app with the message pre-filled (it needs your email in `socials`). To receive messages without that step, create a free form at [Formspree](https://formspree.io) and paste the endpoint into `contactFormEndpoint` in `site.ts`.

---

## Connecting GitHub

1. Set `githubUsername` in `src/config/site.ts`, and set `url` to your live address (this also turns on `sitemap.xml`). The **GitHub** section then lists your most recently pushed public repositories (forks hidden). Tune it with `githubRepoLimit` and `githubExcludeRepos`.
2. Link a project to its repository with `repo: 'username/repo-name'`. The project's detail page then shows live stars, forks, language and last update, plus the repo's **README**, rendered on demand. Relative images and links inside the README are rewritten to point at the repository, so screenshots in your README show up too.
3. Code hosted elsewhere? Use `githubUrl: 'https://…'` instead of `repo` for a plain link.

**Rate limits and security.** The site calls the public GitHub REST API from the visitor's browser *without a token*. GitHub allows 60 unauthenticated requests per hour per visitor IP, so every response is cached in `localStorage` for an hour, and cached data is reused if the limit is hit. If there's no cache, a friendly message links to your GitHub profile instead. **Never add a personal access token**: everything in a static site is public.

**Tip for good-looking repos:** write a short repo description, add topics (they show as `#tags`), and keep a README with photos. It renders directly on your project page.

---

## Deploying

The build uses relative asset paths (`base: './'`) and hash-based URLs (`/#/projects/…`), so the same `dist/` works on GitHub Pages (user or project site), Vercel or Netlify with no extra configuration.

### First-time GitHub setup

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
# Create an empty repository on github.com first (no README), then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Name the repository **`<your-username>.github.io`** to get the URL `https://<your-username>.github.io/`, or use any name (e.g. `portfolio`) for `https://<your-username>.github.io/portfolio/`.

### Option A: GitHub Pages (recommended)

1. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site; progress shows under the **Actions** tab.
3. Update `url` in `src/config/site.ts` to the final address (used for SEO and link previews) and push again.

Every later `git push` redeploys automatically.

### Option B: Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub → **Add New → Project** → import the repository.
2. Vercel detects Vite: build command `npm run build`, output directory `dist`. Click **Deploy**.
3. Every push to `main` redeploys; pull requests get preview URLs.

### Updating the site

Edit a content file → commit → push. That's the whole workflow:

```bash
git add src/content/projects.ts public/images/projects/line-follower
git commit -m "Add line-follower project"
git push
```

---

## Customising the design

The look is a technical drawing sheet: graphite (dark) or drafting white (light), **datum yellow** for annotations and indices, **trace cyan** for anything clickable.

- **Colours**: CSS variables at the top of `src/index.css` (`--c-trace`, `--c-datum`, backgrounds and lines) for both themes.
- **Fonts**: Archivo (headings), Archivo Narrow (labels), IBM Plex Sans (body), IBM Plex Mono (technical text), self-hosted via `@fontsource` (no external requests).
- **Theme**: dark by default. The visitor's choice is saved, and the toggle sits in the nav bar.
- **Section order**: `src/pages/Home.tsx` (and `navSections` in `site.ts` for the nav).
- **Motion**: plain CSS transitions (no animation library), subtle, and off when the OS "reduce motion" setting is on.

Accessibility built in: semantic landmarks, skip link, keyboard-friendly filters and accordions (`aria-pressed`, `aria-expanded`), visible focus rings, and sufficient colour contrast in both themes.

---

© MD. Ratbin Khan Rohan
