interface FilterOption<T extends string> {
  id: T
  label: string
  count: number
}

interface FilterBarProps<T extends string> {
  label: string
  options: FilterOption<T>[]
  value: T
  onChange: (v: T) => void
}

/** Accessible toggle-button group used by the project and lab filters. */
export function FilterBar<T extends string>({ label, options, value, onChange }: FilterBarProps<T>) {
  return (
    <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      {options.map((o) => {
        const active = o.id === value
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={`flex shrink-0 items-center gap-2 rounded-frame border px-3 py-1.5 font-label text-sm font-medium transition-colors ${
              active ? 'border-trace bg-trace/10 text-trace' : 'border-line text-muted hover:border-line-strong hover:text-ink'
            }`}
          >
            {o.label}
            <span className={`font-mono text-[0.7rem] ${active ? 'text-trace' : 'text-faint'}`}>{o.count}</span>
          </button>
        )
      })}
    </div>
  )
}
