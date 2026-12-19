import type { ReactNode } from 'react'

export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-frame border border-line px-2 py-0.5 font-mono text-[0.75rem] leading-5 text-muted ${className}`}>
      {children}
    </span>
  )
}

/** Unmistakable marker for template content, so placeholders never pass as finished work. */
export function PlaceholderBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center border border-dashed border-datum/70 bg-bg/80 px-1.5 py-0.5 font-label text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-datum ${className}`}
      title="Template entry: replace it with your own content"
    >
      Placeholder
    </span>
  )
}
