import { lazy, Suspense } from 'react'
import type { MarkdownProps } from './MarkdownRenderer'

// react-markdown is the largest dependency, so it loads only when Markdown is first shown.
const MarkdownRenderer = lazy(() => import('./MarkdownRenderer'))

export function Markdown({ children, className = '', repo }: MarkdownProps) {
  return (
    <Suspense fallback={<div className={`prose-doc whitespace-pre-line text-muted ${className}`}>{children}</div>}>
      <MarkdownRenderer className={className} repo={repo}>
        {children}
      </MarkdownRenderer>
    </Suspense>
  )
}
