/**
 * Build-time only: renders the home page to static HTML.
 * Called by scripts/prerender.mjs after `vite build --ssr`. Never shipped to browsers.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { AppShell } from './AppShell'

export function render() {
  return renderToString(
    <StrictMode>
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    </StrictMode>,
  )
}
