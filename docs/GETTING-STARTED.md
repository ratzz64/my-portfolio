# Getting started: from zip file to live portfolio

This guide takes you from the downloaded `engineering-portfolio.zip` to a live website at
`https://<your-username>.github.io/`, filled with your own details and your existing GitHub projects.
After the first setup, every change is just **edit a file → commit → live in about 2 minutes**.

- [Part 1: Put the code on GitHub](#part-1-put-the-code-on-github)
- [Part 2: Make it live with GitHub Pages](#part-2-make-it-live-with-github-pages)
- [Part 3: Add your personal details](#part-3-add-your-personal-details)
- [Part 4: Add your projects from your existing repositories](#part-4-add-your-projects-from-your-existing-repositories)
- [Part 5: Remove the example content](#part-5-remove-the-example-content)
- [Part 6: Editing anything later](#part-6-editing-anything-later)
- [Part 7: Where is everything? (cheat sheet)](#part-7-where-is-everything)
- [Part 8: Troubleshooting](#part-8-troubleshooting)

---

## Part 1: Put the code on GitHub

### 1.1 Choose the repository name

| Repository name | Your site's address |
| --- | --- |
| `<your-username>.github.io` (recommended) | `https://<your-username>.github.io/` |
| anything else, e.g. `portfolio` | `https://<your-username>.github.io/portfolio/` |

The first is cleaner for a CV. You can only have one such repository per account.

### 1.2 Create the empty repository

1. On github.com, click **+** (top right) → **New repository**.
2. Repository name: e.g. `rohan.github.io` (use your exact username).
3. Visibility: **Public** (GitHub Pages is free for public repositories).
4. Leave **Add a README**, **.gitignore** and **license** *unticked*: the project already has them.
5. Click **Create repository**.

### 1.3 Upload the code (choose ONE way)

First **unzip** `engineering-portfolio.zip`. You get a folder called `portfolio`. You upload what is **inside** it (`src`, `public`, `package.json` …), not the folder itself.

#### Way A: GitHub Desktop (easiest on Windows, recommended)

1. Install [GitHub Desktop](https://desktop.github.com) and sign in with your GitHub account.
2. **File → Clone repository** → pick the empty repo you just created → choose a location (e.g. `Documents\GitHub`) → **Clone**.
3. Open the cloned folder (**Repository → Show in Explorer**). Copy **everything inside** the unzipped `portfolio` folder into it, including the `.github` folder. (On a Mac, press **Cmd + Shift + .** in Finder to see it.)
4. Back in GitHub Desktop you'll see ~95 changed files. Type a summary such as `Initial portfolio`, click **Commit to main**, then **Push origin**.

#### Way B: command line (Git installed)

```bash
cd path/to/portfolio            # the unzipped folder
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

#### Way C: browser upload only (no installs)

1. On the empty repository page, click **uploading an existing file**.
2. Open the unzipped `portfolio` folder, select **all** its contents and drag them onto the page.
3. Click **Commit changes**.
4. **Check that `.github/workflows/deploy.yml` arrived.** Some browsers skip folders whose names start with a dot. If you don't see a `.github` folder in the repo:
   - **Add file → Create new file**, and type the name `.github/workflows/deploy.yml` (typing the `/` creates the folders).
   - Open `.github/workflows/deploy.yml` from the zip in Notepad, copy everything, paste it in, then **Commit changes**.

✅ **Check:** your repository's file list shows `.github`, `docs`, `public`, `scripts`, `src`, `package.json`, `README.md` and so on. There should be **no** `node_modules` folder (it isn't needed and it's ignored).

---

## Part 2: Make it live with GitHub Pages

1. In the repository: **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **GitHub Actions**. (Not "Deploy from a branch".)
3. Go to the **Actions** tab. If the first run (triggered by your upload) failed because Pages wasn't switched on yet, open it and click **Re-run all jobs**. Or click **Deploy to GitHub Pages → Run workflow**.
4. Wait for the green check (about 1–2 minutes). Your site is live at the address from 1.1. The address also appears in **Settings → Pages**.

**Finally, tell the site its own address.** Open `src/config/site.ts` on GitHub, click the ✏️ pencil, and set:

```ts
url: 'https://<your-username>.github.io/',   // or …github.io/portfolio/
```

Commit. This fixes link previews on LinkedIn and WhatsApp and turns on the `sitemap.xml` that search engines use.

> Optional: **Vercel** instead of GitHub Pages: sign in at vercel.com with GitHub → **Add New → Project** → import the repo → **Deploy**. No settings needed. Every push redeploys there too.

---

## Part 3: Add your personal details

All edits below can be made directly on github.com: open the file, click ✏️, edit, then **Commit changes**. Anything still in `[square brackets]` is a placeholder. It shows greyed-out with a dashed underline, and placeholder links stay unclickable until you fill them.

### 3.1 `src/config/site.ts`: identity and links

| Field | What to put |
| --- | --- |
| `name`, `shortName`, `initials` | Already set to your name. Change the formatting if you like. |
| `title` | e.g. `'Mechatronics Engineering Student'` |
| `institution`, `institutionShort` | Your university's full and short name |
| `location` | e.g. `'Dhaka, Bangladesh'` |
| `intro` | 2–3 sentences shown under your name in the hero |
| `profileImage` | See 3.2 |
| `url` | Your live address (Part 2) |
| `githubUsername` | Your GitHub username: turns on the **GitHub** section with your latest repos |
| `githubExcludeRepos` | Repo names to hide from that section, e.g. `['old-test', 'homework-1']` |
| `contactFormEndpoint` | Optional, see 3.6 |

Then the `socials` list just below: replace each `[…]`. Example:

```ts
{ id: 'email', label: 'Email', url: 'mailto:rohan@example.com', handle: 'rohan@example.com' },
{ id: 'github', label: 'GitHub', url: 'https://github.com/rohan', handle: 'rohan' },
{ id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rohan-khan', handle: 'rohan-khan' },
```

Delete a whole line (e.g. YouTube) if you don't use it. Supported ids: `email`, `github`, `linkedin`, `youtube`, `x`, `kaggle`, `website`, `researchgate`, `orcid`.

### 3.2 Profile photo

1. Prepare a portrait photo, ideally 800 × 1000 px (4:5) and under 300 KB. A free converter like squoosh.app can make a `.webp`.
2. On GitHub, open `public/images/profile/` → **Add file → Upload files** → drop `me.webp` → commit.
3. In `site.ts` set `profileImage: 'images/profile/me.webp'`.

### 3.3 Resume PDF

Open `public/` → **Add file → Upload files** → upload your CV named exactly **`resume.pdf`** (it replaces the placeholder) → commit. Every "Download CV" button uses it.

### 3.4 Resume section: `src/content/resume.ts`

Fill in `education` (university, degree, period, details), `experience` (internships, club roles, lab work; the section stays hidden while this list is empty), `certifications`, `achievements`, and `highlightedProjects` (the ids of 2–4 projects for the resume sidebar, added in Part 4). Delete any `[placeholder]` lines you don't need.

### 3.5 About text: `src/content/about.ts`

Your About paragraphs, the four "engineering philosophy" steps, the "What I enjoy" list and the small focus tags in the hero. Rewrite them in your own words.

### 3.6 Skills, learning journey and contact form

- **Skills**: `src/content/skills.ts`. Add `{ name: 'STM32' }` inside a group, or copy a group block to make a new one.
- **Learning journey**: `src/content/journey.ts`. Replace the example entries (marked `placeholder: true`), and update `updated:` each time.
- **Contact form**: once your email is in `socials`, the form opens the visitor's email app. To receive messages directly instead, create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `contactFormEndpoint` in `site.ts`.

---

## Part 4: Add your projects from your existing repositories

Your projects already live in their own GitHub repositories, so each portfolio entry is short. Link the repo, and its **live stats and README appear on your project page automatically**.

### 4.1 Prepare each project repository (5 minutes each, worth it)

On each project repo's GitHub page:
1. Make sure it's **Public** (Settings → General → Danger Zone → Change visibility).
2. Click the ⚙️ next to **About** (right side): add a one-line **description** and **topics** such as `arduino`, `esp32`, `robotics`, `pcb`, `matlab`.
3. Give it a good **README.md**: what it is, a photo, wiring or circuit diagram, how to run it, results. Images and relative links inside it display correctly on your portfolio.

### 4.2 Create the entries

**Option 1: generate them automatically (needs Node.js on your computer).**
Install [Node.js 22](https://nodejs.org). In the portfolio folder (the one you cloned in Part 1, Way A), open a terminal (in GitHub Desktop: **Repository → Open in Command Prompt**) and run:

```bash
npm install
npm run repo-snippets -- <your-github-username>
```

It reads all your public repositories and writes **`repo-snippets.txt`**: one ready-made entry per repo, with title, description, categories, technologies and date filled in from GitHub. Copy the entries you want into `src/content/projects.ts`, and fix every line marked `CHECK`. Categories are guessed from your repo's topics, so verify them.

**Option 2: write them by hand.** For each project, paste this into `src/content/projects.ts` directly under `export const projects: Project[] = [`:

```ts
  {
    id: 'line-follower-robot',                          // unique, lowercase-with-hyphens
    title: 'PID line-following robot',
    description: 'A two-wheel robot that follows a line using an IR sensor array and a PID controller.',
    categories: ['robotics', 'embedded'],               // robotics, embedded, electronics, pcb, programming, automation, simulation
    technologies: ['Arduino Nano', 'C++', 'QTR-8A', 'PID'],
    repo: 'your-username/line-follower-robot',          // exactly as in the repo's URL
    status: 'completed',                                // completed | in-progress | planned
    date: '2026-03',
    featured: true,                                     // featured projects are shown first
  },
```

That alone produces a card and a project page that shows the repository's README. Add more any time:
- `thumbnail`: the card image (see 4.3).
- `demoUrl: 'https://youtu.be/…'`: a "Live demo" button.
- `docs: { overview, problem, objectives, hardware, circuitDiagrams, results, challenges, … }`: a full structured write-up. The detail page shows each section you fill in, and the README is still available below it. The full field list, with examples, is in [ADDING-A-PROJECT.md](ADDING-A-PROJECT.md).

### 4.3 Project images: use the ones already in your repos

You don't need to re-upload photos. In the project repo, open the image file → click **Raw** → copy the address. It looks like:

```
https://raw.githubusercontent.com/<you>/<repo>/main/images/robot.jpg
```

Use it directly:

```ts
thumbnail: 'https://raw.githubusercontent.com/rohan/line-follower-robot/main/images/robot.jpg',
```

The same works for `circuitDiagrams` and `media`. Alternatively, upload images to `public/images/projects/<id>/` in the portfolio repo and use `'images/projects/<id>/cover.webp'`. Card images look best at 16:10, around 1200 × 750.

### 4.4 Commit and check

Commit `projects.ts`. Watch **Actions** for the green check, then refresh your site. If the run is red, see Part 8: your live site stays unchanged until the problem is fixed.

---

## Part 5: Remove the example content

Already done in this version: the example projects and lab notes have been replaced with your real GitHub projects. If you start from the original template instead, delete every block whose `id` starts with `example-` in `src/content/projects.ts` and `src/content/lab.ts`, and any entry with `placeholder: true` in `src/content/journey.ts`.

--- | --- |
| `src/content/projects.ts` | every block whose `id` starts with `example-` (from its `{` to its `},`) |
| `src/content/lab.ts` | the `example-…` entries. If you have no lab notes yet, leave just `export const labEntries: LabEntry[] = []` and the Lab section and its nav link disappear automatically until you add one |
| `src/content/journey.ts` | entries with `placeholder: true` (or remove just that line once an entry is real) |
| `src/content/resume.ts` | any remaining `[…]` lines, and update `highlightedProjects` to your real project ids |

---

## Part 6: Editing anything later

Every commit to `main` rebuilds and redeploys automatically. Pick whichever editor suits the change:

| Method | Best for |
| --- | --- |
| **✏️ Pencil on github.com** | one quick change in one file |
| **github.dev**: press the **`.`** key on your repo's page | several files at once, in a full VS Code editor in the browser. Edit, then use the **Source Control** icon (left bar) to commit and push. You can drag images into its file tree too. |
| **GitHub Desktop + VS Code** on your computer | bigger changes, with a live preview: run `npm install` once, then `npm run dev` and open http://localhost:5173. The page updates as you save. Run `npm run build` before pushing to catch mistakes early. |

Always check the **Actions** tab after a commit: green means live. A red run never breaks the live site.

---

## Part 7: Where is everything?

| What you see on the site | File |
| --- | --- |
| Name, title, intro, location, links, GitHub username | `src/config/site.ts` |
| Hero focus tags, About text, philosophy steps, "What I enjoy" | `src/content/about.ts` |
| Profile photo | `public/images/profile/` + `profileImage` in `site.ts` |
| Skills | `src/content/skills.ts` |
| Projects and project pages | `src/content/projects.ts` |
| Project filter labels | `src/lib/categories.ts` |
| Engineering Lab | `src/content/lab.ts` |
| Learning journey and goals | `src/content/journey.ts` |
| Education, experience, certifications | `src/content/resume.ts` |
| Downloadable CV | `public/resume.pdf` |
| Nav menu order and labels | `navSections` in `src/config/site.ts` |
| Order of sections on the page | `src/pages/Home.tsx` |
| Colours (both themes) | top of `src/index.css` (`--c-bg`, `--c-trace`, `--c-datum` …) |
| Link-preview image (WhatsApp, LinkedIn) | `public/og-image.png` (1200 × 630) |
| Browser tab icon | `public/favicon.svg` |

Everything else (components, layout, GitHub loading) is the website's engine; you don't need to touch it.

---

## Part 8: Troubleshooting

| Problem | Fix |
| --- | --- |
| Actions run is red with **"Get Pages site failed"** or **"Not Found"** | Pages isn't on yet: Settings → Pages → Source → **GitHub Actions**, then re-run the workflow. |
| No workflow runs at all after a commit | `.github/workflows/deploy.yml` is missing (common with browser upload). Create it as in Way C, step 4. |
| Red run in the **build** step | Open the run → **build** → expand the red step. Content mistakes are explained in plain English (duplicate id, unknown category, bad date…). `error TS…` messages point to a missing comma, quote or bracket at the line number shown in `projects.ts` (or whichever file). |
| Site shows the old version | Wait for the green check, then hard-refresh (Ctrl + Shift + R). GitHub Pages can cache for a few minutes. |
| Image shows "Image pending" | The path doesn't match a file. Paths are case-sensitive (`Robot.JPG` ≠ `robot.jpg`). Repo images need the **Raw** URL, not the normal page URL. |
| Project page says repository details are unavailable | The repo is private, the `repo` value doesn't exactly match `owner/name`, or GitHub's hourly limit for your network was reached (it clears within the hour). |
| GitHub section shows setup steps instead of repos | Set `githubUsername` in `site.ts`. |
| Contact form button is disabled | Add your email to `socials` in `site.ts`. |
| Apostrophe broke the file (`I'm`) | Inside `'single quotes'` write `\'` (`'I\'m'`), or wrap the text in double quotes or backticks. |

**Custom domain (optional):** buy a domain, then follow Settings → Pages → **Custom domain** and GitHub's DNS instructions. Update `url` in `site.ts` afterwards.
