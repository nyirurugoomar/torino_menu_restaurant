import type { BadgeVariant } from '../../data/menuData'

interface BadgeProps {
  label: BadgeVariant
  size?: 'sm' | 'md'
}

const BADGE_STYLES: Record<string, string> = {
  Popular:
    'border-[#D4A56A]/35 bg-[#D4A56A]/15 text-[#E8C491]',
  "Chef's Special":
    'border-amber-400/35 bg-amber-400/15 text-amber-200',
  New:
    'border-sky-400/30 bg-sky-400/12 text-sky-200',
  Vegetarian:
    'border-emerald-400/30 bg-emerald-400/12 text-emerald-200',
}

export function Badge({ label, size = 'sm' }: BadgeProps) {
  const toneClass =
    BADGE_STYLES[label] ??
    'border-white/15 bg-white/[0.06] text-[#E6E1D6]'

  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-[11px] tracking-wide'
      : 'px-2.5 py-1 text-xs tracking-wide'

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium uppercase leading-none ${toneClass} ${sizeClass}`}
    >
      {label}
    </span>
  )
}
