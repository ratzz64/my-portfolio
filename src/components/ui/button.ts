export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-frame font-label font-semibold tracking-[0.02em] transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-trace text-trace-ink px-5 py-2.5 hover:bg-[color-mix(in_srgb,var(--c-trace)_86%,var(--c-ink))]',
  secondary: 'border border-line-strong bg-surface/60 px-5 py-2.5 text-ink hover:border-trace hover:text-trace',
  ghost: 'px-2 py-2.5 text-trace underline-offset-4 hover:underline',
}

/** Shared button styling for <a>, <button> and router <Link>. */
export const buttonClass = (variant: ButtonVariant = 'primary', extra = '') => `${base} ${variants[variant]} ${extra}`
