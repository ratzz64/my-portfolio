import { useEffect } from 'react'
import { site } from '../config/site'

/** Sets the tab title and meta description for the current page; restores the defaults on unmount. */
export function useDocumentTitle(title?: string, description?: string) {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const baseDescription = meta?.content
    const base = `${site.name} | ${site.title}`
    document.title = title ? `${title} | ${site.shortName}` : base
    if (meta && description) meta.content = description
    return () => {
      document.title = base
      if (meta && baseDescription) meta.content = baseDescription
    }
  }, [title, description])
}
