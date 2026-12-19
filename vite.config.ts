import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { isPlaceholder, site, socials } from './src/config/site.ts'
import { projects } from './src/content/projects.ts'
import { labEntries } from './src/content/lab.ts'
import { resume } from './src/content/resume.ts'
import { projectCategories } from './src/lib/categories.ts'

const publicDir = fileURLToPath(new URL('./public', import.meta.url))

const description = `${site.shortName}, ${site.title}. Robotics, embedded systems, electronics, PCB design and automation projects, experiments and notes.`

/**
 * Fills the SEO tags in index.html from src/config/site.ts (so your name and
 * description live in one place) and, in production builds, preloads the
 * fonts used above the fold to avoid text reflowing when they arrive.
 */
function siteMeta(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.title,
    ...(isPlaceholder(site.institution) ? {} : { affiliation: { '@type': 'CollegeOrUniversity', name: site.institution } }),
    url: site.url,
    sameAs: socials.filter((s) => s.url.startsWith('http') && !isPlaceholder(s.url)).map((s) => s.url),
  }
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const heroFonts = [/archivo-latin-700-normal-.*\.woff2$/, /ibm-plex-sans-latin-400-normal-.*\.woff2$/, /archivo-narrow-latin-600-normal-.*\.woff2$/]

  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        let out = html
          .replaceAll('%SITE_TITLE%', esc(`${site.name} | ${site.title}`))
          .replaceAll('%SITE_DESCRIPTION%', esc(description))
          .replaceAll('%SITE_URL%', esc(site.url))
          .replaceAll('%SITE_NAME%', esc(site.name))
          .replace('%SITE_JSONLD%', JSON.stringify(jsonLd).replace(/</g, '\\u003c'))
        if (ctx.bundle) {
          const preloads = Object.keys(ctx.bundle)
            .filter((f) => heroFonts.some((re) => re.test(f)))
            .map((f) => `<link rel="preload" href="./${f}" as="font" type="font/woff2" crossorigin />`)
            .join('\n    ')
          out = out.replace('</title>', `</title>\n    ${preloads}`)
        }
        return out
      },
    },
  }
}

/** Emits robots.txt and, once `site.url` is set, sitemap.xml. */
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const hasUrl = !isPlaceholder(site.url) && !site.url.includes('your-github-username')
      const base = site.url.endsWith('/') ? site.url : `${site.url}/`
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${hasUrl ? `\nSitemap: ${base}sitemap.xml\n` : ''}` })
      if (hasUrl) {
        const today = new Date().toISOString().slice(0, 10)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
        })
      }
    },
  }
}

/**
 * Checks the content files on every dev start and build.
 * Errors stop the build (so a typo never reaches the live site);
 * warnings, such as an image that isn't in /public yet, are printed only.
 */
function contentCheck(): Plugin {
  return {
    name: 'content-check',
    buildStart() {
      const errors: string[] = []
      const warnings: string[] = []
      const validCats = new Set(projectCategories.map((c) => c.id))
      const seen = new Set<string>()
      const imageExists = (p?: string) => !p || /^(https?:)?\/\//.test(p) || existsSync(resolve(publicDir, p.replace(/^\//, '')))
      const dateOk = (d?: string) => !d || /^\d{4}(-\d{2}(-\d{2})?)?$/.test(d)

      for (const p of projects) {
        const where = `projects.ts → "${p.id}"`
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) errors.push(`${where}: id must be lowercase letters, numbers and hyphens (e.g. "line-follower-robot").`)
        if (seen.has(p.id)) errors.push(`${where}: this id is used twice. Every project needs a unique id.`)
        seen.add(p.id)
        if (!p.title?.trim()) errors.push(`${where}: title is empty.`)
        if (!p.categories?.length) errors.push(`${where}: add at least one category.`)
        for (const c of p.categories ?? []) if (!validCats.has(c)) errors.push(`${where}: unknown category "${c}". Use one of: ${[...validCats].join(', ')}.`)
        if (p.repo && !/^[\w.-]+\/[\w.-]+$/.test(p.repo)) errors.push(`${where}: repo must look like "username/repo-name", not a full URL.`)
        if (!dateOk(p.date)) errors.push(`${where}: date must be "YYYY", "YYYY-MM" or "YYYY-MM-DD".`)
        if (p.placeholder) continue
        const imgs = [p.thumbnail, ...(p.docs?.circuitDiagrams ?? []).map((i) => i.src), ...(p.docs?.architectureImages ?? []).map((i) => i.src), ...(p.docs?.media ?? []).map((i) => i.src)]
        for (const img of imgs) if (!imageExists(img)) warnings.push(`${where}: image not found at public/${img}`)
      }

      const labIds = new Set<string>()
      for (const e of labEntries) {
        if (labIds.has(e.id)) errors.push(`lab.ts → "${e.id}": this id is used twice.`)
        labIds.add(e.id)
        if (!dateOk(e.date)) errors.push(`lab.ts → "${e.id}": date must be "YYYY", "YYYY-MM" or "YYYY-MM-DD".`)
        if (!e.placeholder) for (const img of e.images ?? []) if (!imageExists(img.src)) warnings.push(`lab.ts → "${e.id}": image not found at public/${img.src}`)
      }

      for (const id of resume.highlightedProjects) if (!seen.has(id)) warnings.push(`resume.ts → highlightedProjects: no project with id "${id}".`)
      if (site.profileImage && !imageExists(site.profileImage)) warnings.push(`site.ts → profileImage: not found at public/${site.profileImage}`)
      if (!imageExists(resume.file)) warnings.push(`resume.ts → file: not found at public/${resume.file}`)

      for (const w of warnings) this.warn(w)
      if (errors.length) this.error(`Content problems found:\n  • ${errors.join('\n  • ')}`)
    },
  }
}

// `base: './'` makes the build work on GitHub Pages project sites
// (username.github.io/repo-name/), user sites, Vercel and Netlify alike,
// because every asset is referenced relative to index.html.
// Routing uses HashRouter, so no server rewrites are needed.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react(), tailwindcss(), siteMeta(), seoFiles(), contentCheck()],
  build: isSsrBuild
    ? { copyPublicDir: false, emptyOutDir: true }
    : {
        rolldownOptions: {
          output: {
            // Long-lived vendor chunks: your content changes don't invalidate the browser cache for these.
            codeSplitting: {
              groups: [
                { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
              ],
            },
          },
        },
      },
}))
