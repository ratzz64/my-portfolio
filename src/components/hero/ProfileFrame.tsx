import { useEffect, useRef, useState } from 'react'
import { asset } from '../../lib/content'
import { site } from '../../config/site'

/**
 * Profile photo framed like a part on a drawing sheet, with a title block
 * underneath. With no photo set (or a missing file), shows a clearly
 * labelled placeholder instead.
 */
export function ProfileFrame() {
  const [failed, setFailed] = useState(false)
  const showImage = !!site.profileImage && !failed
  const img = useRef<HTMLImageElement>(null)
  // The image may already have failed in the prerendered HTML, before React attached onError.
  useEffect(() => {
    const el = img.current
    if (el?.complete && el.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <figure className="relative mx-auto w-full max-w-[15rem] sm:max-w-[22rem]">
      {/* Vertical dimension line */}
      <div aria-hidden className="absolute top-0 bottom-[5.5rem] -left-7 hidden w-4 sm:block">
        <div className="absolute inset-y-0 left-1/2 w-px bg-datum/60" />
        <div className="absolute top-0 left-0 h-px w-full bg-datum/60" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-datum/60" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 bg-bg px-1 font-mono text-[0.65rem] whitespace-nowrap text-datum">
          FIG. 01
        </span>
      </div>

      <div className="crop border border-line-strong bg-surface p-2">
        {showImage ? (
          <img
            ref={img}
            src={asset(site.profileImage)}
            alt={`Portrait of ${site.shortName}`}
            width={640}
            height={800}
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="aspect-[4/5] w-full object-cover"
          />
        ) : (
          <div className="hatch relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-bg">
            <span className="font-display text-6xl font-semibold tracking-tight text-line-strong">{site.initials}</span>
            <span className="label border border-dashed border-line-strong bg-bg px-2 py-1 uppercase tracking-[0.14em]">Photo placeholder</span>
            <code className="absolute bottom-3 font-mono text-[0.65rem] text-faint">public/images/profile/</code>
          </div>
        )}
      </div>

      {/* Title block */}
      <figcaption className="mt-3 grid grid-cols-[auto_1fr] border border-line-strong font-mono text-[0.7rem] leading-tight">
        {[
          ['DRAWN BY', site.initials],
          ['TITLE', site.title],
          ['REV', site.revision],
        ].map(([k, v], i) => (
          <div key={k} className={`contents`}>
            <span className={`border-r border-line-strong px-2.5 py-1.5 text-faint ${i ? 'border-t' : ''}`}>{k}</span>
            <span className={`truncate px-2.5 py-1.5 text-ink ${i ? 'border-t border-line-strong' : ''}`}>{v}</span>
          </div>
        ))}
      </figcaption>
    </figure>
  )
}
