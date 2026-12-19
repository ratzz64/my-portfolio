# Adding a new engineering project

You only ever touch **one content file** (`src/content/projects.ts`) and **one image folder** (`public/images/projects/<your-project>/`). Cards, category filters, counts, the detail page, its table of contents and the GitHub section all update automatically.

There are two ways to do it. Route A needs nothing but a web browser. Route B is faster once you're used to it.

---

## Before you start: gather the material (10 minutes)

| What | Format | Required? |
| --- | --- | --- |
| A short **id** for the project | lowercase, hyphens: `line-follower-robot` | ✅ |
| **Title** and a 1–2 sentence **description** | text | ✅ |
| **Categories** (one or more) | `robotics` `embedded` `electronics` `pcb` `programming` `automation` `simulation` | ✅ |
| **Technologies**: parts, boards, tools, languages | list | ✅ |
| **Cover image** | WebP or JPEG, 1200 × 750 px (16:10), under 300 KB | optional (a drawing is generated if missing) |
| Circuit diagram, architecture drawing, result photos | WebP/JPEG/PNG | optional |
| The project's **GitHub repository** | `your-username/repo-name` | optional, recommended |
| Demo video | YouTube link | optional |

Name image files simply: `cover.webp`, `circuit.webp`, `result-1.webp`. No spaces.

> **Tip: create the project's own repository first.** Put the code, firmware, schematics and a README (with photos) in a repo such as `github.com/<you>/line-follower-robot`. When you link it, your portfolio shows its live stars, language and README automatically.

---

## Route A: entirely on github.com (no installs)

**1. Upload the images.**
On your computer, put the images in a folder named after the project id, e.g. `line-follower-robot/`. On GitHub, open your portfolio repository, go into `public/images/projects/`, then **Add file → Upload files**. Drag the **whole folder** onto the page: GitHub keeps the folder, so the files land in `public/images/projects/line-follower-robot/`. Commit with a message like *"Add line follower images"*.

**2. Open the projects file.**
Go to `src/content/projects.ts` → click the **pencil icon** (Edit this file).

**3. Add your entry.**
Find the line `export const projects: Project[] = [` and paste this block **directly under it** (so it appears first), then replace the values:

```ts
  {
    id: 'line-follower-robot',
    title: 'PID line-following robot',
    description: 'A two-wheel robot that follows a black line using an IR sensor array and a PID controller.',
    categories: ['robotics', 'embedded'],
    technologies: ['Arduino Nano', 'C++', 'QTR-8A', 'L298N', 'PID'],
    status: 'completed',            // 'completed' | 'in-progress' | 'planned'
    date: '2026-11',                // 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'
    featured: true,                 // featured projects are listed first
    thumbnail: 'images/projects/line-follower-robot/cover.webp',
    repo: 'your-username/line-follower-robot',
    // demoUrl: 'https://youtu.be/...',
    docs: {
      overview: 'What it is and why you built it.',
      problem: 'The problem or question it addresses.',
      objectives: ['Follow the line at 1 m/s', 'Recover from 90° turns'],
      hardware: [
        { name: 'Arduino Nano', qty: 1 },
        { name: 'QTR-8A reflectance sensor array', qty: 1 },
        { name: 'N20 gear motor', qty: 2, note: '600 RPM' },
      ],
      software: ['Arduino IDE', 'C++'],
      circuitDiagrams: [{ src: 'images/projects/line-follower-robot/circuit.webp', alt: 'Wiring diagram', caption: 'Sensor array and motor driver wiring' }],
      architecture: 'Sensors → Arduino (PID) → motor driver → motors',
      implementation: 'How you built it. Markdown and code blocks work.',
      workingPrinciple: 'The physics or control idea, in plain words.',
      results: 'What worked and what you measured.',
      media: [{ src: 'images/projects/line-follower-robot/result-1.webp', alt: 'Robot on the track' }],
      // videoEmbedUrl: 'https://www.youtube.com/embed/VIDEO_ID',
      challenges: [{ challenge: 'It oscillated on straight lines.', solution: 'Lowered Kp and added a small derivative term.' }],
      futureImprovements: ['Add a second sensor row for junction detection'],
    },
  },
```

Rules that keep the file valid:
- Every text value is in `'single quotes'`. If your text contains an apostrophe, write it as `\'` (e.g. `'I didn\'t expect'`) or use a backtick string `` `I didn't expect` ``.
- Every line inside `{ }` ends with a **comma**, and so does the closing `},` of the project.
- **Delete any `docs` line you don't have content for.** That section simply won't appear. A project can start as just `id`, `title`, `description`, `categories` and `technologies`, and grow later.

**4. Commit.**
Click **Commit changes…**, write a message (*"Add line follower project"*), and commit directly to `main`.

**5. Watch it deploy.**
Open the **Actions** tab. A workflow called *Deploy to GitHub Pages* starts. After about 1–2 minutes:
- ✅ **Green check**: your site is live with the new project. Refresh your portfolio (hard refresh: Ctrl + Shift + R).
- ❌ **Red cross**: nothing changed on your live site (the previous version stays up). Click the run → **build** step and read the message; see *Troubleshooting* below. Fix the file and commit again.

---

## Route B: on your computer (VS Code)

One-time setup: install [Node.js 22](https://nodejs.org) and [Git](https://git-scm.com), then:

```bash
git clone https://github.com/<you>/<portfolio-repo>.git
cd <portfolio-repo>
npm install
```

For each new project:

```bash
git pull                      # get the latest version first
npm run dev                   # live preview at http://localhost:5173
```

1. Copy your images into `public/images/projects/<id>/`.
2. Paste the block from step 3 above into `src/content/projects.ts` and fill it in. VS Code autocompletes the field names and underlines mistakes in red as you type.
3. Check the preview in your browser. It updates on every save. Open the card and read through the detail page.
4. Run the same check GitHub will run:
   ```bash
   npm run build
   ```
   If this succeeds, the deploy will succeed.
5. Publish:
   ```bash
   git add .
   git commit -m "Add line follower project"
   git push
   ```
   Then watch the **Actions** tab as in Route A step 5.

---

## Troubleshooting

The build checks your content before deploying, and the messages say exactly what to fix:

| Message | Fix |
| --- | --- |
| `this id is used twice` | Give the project a different `id`. |
| `id must be lowercase letters, numbers and hyphens` | `My Robot!` → `my-robot` |
| `unknown category "Robotics"` | Categories are lowercase: `robotics`. |
| `repo must look like "username/repo-name", not a full URL` | Use `'rohan/line-follower'`, not `'https://github.com/...'`. |
| `date must be "YYYY", "YYYY-MM"…` | `'2026-11'`, not `'Nov 2026'`. |
| `image not found at public/…` (a *warning*, build continues) | Check the file name and folder; paths are case-sensitive on GitHub (`Cover.webp` ≠ `cover.webp`). |
| `error TS1005: ',' expected` (or similar, pointing at projects.ts) | A missing comma, quote or bracket on or just before the line it names. |

Other questions:
- **The project shows "Image pending".** The image path doesn't match a file in `public/`. Paths start with `images/…` (no `public/` and no leading slash).
- **The GitHub repo card says it's unavailable.** The repository must be **public**, and `repo` must match its exact name.
- **I want it hidden while I work on it.** Add `draft: true`. It shows in `npm run dev` but not on the live site.
- **Remove a project.** Delete its block (from `{` to `},`) and commit.

---

## Same pattern for everything else

| To add… | Edit | Notes |
| --- | --- | --- |
| A small experiment / lab note | `src/content/lab.ts` | `kind`, a one-line `summary`, optional Markdown `body` |
| A skill | `src/content/skills.ts` | `{ name: 'STM32' }` inside a group |
| Something you're learning, or a goal | `src/content/journey.ts` | bump `updated` |
| Education, experience, certificate | `src/content/resume.ts` | and replace `public/resume.pdf` |
| Email, LinkedIn, GitHub username | `src/config/site.ts` | links ending in `[...]` stay disabled until set |

Each is a commit away from being live, exactly like a project.
