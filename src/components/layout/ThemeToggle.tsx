import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

/** Both icons are rendered and CSS shows the right one, so prerendered HTML never mismatches. */
export function ThemeToggle() {
  const { toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className="grid size-9 place-items-center rounded-frame border border-line text-muted transition-colors hover:border-trace hover:text-trace"
    >
      <Sun className="size-4 light:hidden" strokeWidth={1.75} aria-hidden />
      <Moon className="hidden size-4 light:block" strokeWidth={1.75} aria-hidden />
    </button>
  )
}
