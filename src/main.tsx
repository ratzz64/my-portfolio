import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build prerenders the home page into index.html (fast first paint, crawlable
// content). Reuse that HTML on the home route; on any other route start fresh.
const onHome = !location.hash || location.hash === '#' || location.hash === '#/'

if (root.hasChildNodes() && onHome) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
