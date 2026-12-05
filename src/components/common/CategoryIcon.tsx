import { Flame, Pizza, Salad, UtensilsCrossed, Wheat } from 'lucide-react'
import type { CategoryIconName } from '../../data/menuData'

interface CategoryIconProps {
  name?: CategoryIconName
  className?: string
}

export function CategoryIcon({
  name = 'utensils',
  className = 'h-4 w-4',
}: CategoryIconProps) {
  switch (name) {
    case 'flame':
      return <Flame className={className} aria-hidden="true" />
    case 'salad':
      return <Salad className={className} aria-hidden="true" />
    case 'wheat':
      return <Wheat className={className} aria-hidden="true" />
    case 'pizza':
      return <Pizza className={className} aria-hidden="true" />
    case 'utensils':
    default:
      return <UtensilsCrossed className={className} aria-hidden="true" />
  }
}
