import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { asset } from '../../lib/content'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  /** Tailwind aspect class for the fallback box, e.g. "aspect-[16/10]". */
  aspect?: string
  eager?: boolean
}

/**
 * Lazy-loaded image that degrades to a hatched "drawing missing" box if the
 * file doesn't exist yet, so a typo or a not-yet-added photo never shows a broken icon.
 */
export function SmartImage({ src, alt, className = '', aspect = 'aspect-[16/10]', eager }: SmartImageProps) {
  const [failed, setFailed] = useState(!src)
  const img = useRef<HTMLImageElement>(null)
  // The image may already have failed in the prerendered HTML, before React attached onError.
  useEffect(() => {
    const el = img.current
    if (el?.complete && el.naturalWidth === 0) setFailed(true)
  }, [src])

  if (failed) {
    return (
      <div className={`hatch flex ${aspect} w-full flex-col items-center justify-center gap-2 border border-line bg-surface p-4 text-center ${className}`} role="img" aria-label={alt}>
        <ImageOff aria-hidden className="size-5 text-faint" />
        <span className="label">Image pending</span>
        {src && <code className="max-w-full truncate font-mono text-[0.7rem] text-faint">public/{src.replace(/^\//, '')}</code>}
      </div>
    )
  }

  return (
    <img
      ref={img}
      src={asset(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`w-full border border-line bg-surface object-cover ${aspect} ${className}`}
    />
  )
}
