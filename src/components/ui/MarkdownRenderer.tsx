import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { asset } from '../../lib/content'

export interface MarkdownProps {
  children: string
  className?: string
  /**
   * "owner/repo" when rendering a GitHub README: relative image paths then load
   * from the repository and relative links open the file on GitHub.
   */
  repo?: string
}

const isAbsolute = (u: string) => /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(u)

/** Renders Markdown from content files. Relative image paths resolve into /public. */
export default function MarkdownRenderer({ children, className = '', repo }: MarkdownProps) {
  return (
    <div className={`prose-doc ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url, key) => {
          const safe = defaultUrlTransform(url)
          if (!safe || isAbsolute(safe) || safe.startsWith('#')) return safe
          const path = safe.replace(/^\.?\//, '')
          if (repo) return key === 'src' ? `https://raw.githubusercontent.com/${repo}/HEAD/${path}` : `https://github.com/${repo}/blob/HEAD/${path}`
          return key === 'src' ? asset(path) : safe
        }}
        components={{
          a: ({ href, children: c, node: _node, ...rest }) => {
            // In-page anchors (#heading) would be read as routes by the hash router: scroll instead.
            if (href?.startsWith('#') && !href.startsWith('#/')) {
              return (
                <a
                  href={href}
                  {...rest}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {c}
                </a>
              )
            }
            const external = !!href && /^https?:/.test(href)
            return (
              <a href={href} {...rest} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {c}
              </a>
            )
          },
          img: ({ node: _node, alt, ...rest }) => <img {...rest} alt={alt ?? ''} loading="lazy" decoding="async" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
