import { HashRouter } from 'react-router-dom'
import { AppShell } from './AppShell'

/**
 * HashRouter keeps URLs like /#/projects/my-robot working on GitHub Pages
 * (and any static host) without server rewrite rules.
 */
export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  )
}
