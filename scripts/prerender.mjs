// Injects the prerendered home page into dist/index.html, then cleans up.
// Runs automatically as the last step of `npm run build`.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = resolve(root, 'node_modules/.prerender')
const indexPath = resolve(root, 'dist/index.html')

try {
  const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-prerender.js')).href)
  const html = render()
  const page = readFileSync(indexPath, 'utf8')
  if (!page.includes('<div id="root"></div>')) throw new Error('Could not find <div id="root"></div> in dist/index.html')
  writeFileSync(indexPath, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`))
  console.log(`✓ prerendered home page (${(html.length / 1024).toFixed(1)} kB of HTML)`)
} catch (err) {
  // Prerendering is an optimisation: if it fails the site still works as a normal SPA.
  console.warn('⚠ prerender skipped, the site will render in the browser instead:\n ', err?.message ?? err)
} finally {
  rmSync(ssrDir, { recursive: true, force: true })
}
