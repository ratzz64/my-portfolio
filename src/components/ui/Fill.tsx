/**
 * Renders text and highlights any [placeholder] segments, so missing details
 * are obvious on the live site and easy to spot while editing.
 */
export function Fill({ text, className = '' }: { text?: string; className?: string }) {
  if (!text) return null
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean)
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span key={i} className="text-faint underline decoration-datum/60 decoration-dashed underline-offset-4" title="Placeholder: edit in src/content or src/config">
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  )
}
