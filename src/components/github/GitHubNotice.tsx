import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

export function GitHubNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="flex gap-3 border border-dashed border-line-strong bg-surface p-5">
      <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-datum" />
      <div>
        <p className="font-display font-semibold text-ink">{title}</p>
        <div className="mt-1 text-sm text-muted">{children}</div>
      </div>
    </div>
  )
}
