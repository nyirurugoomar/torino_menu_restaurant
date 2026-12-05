import type { MenuCategory, MenuItem } from '../../data/menuData'
import { getLocalizedCategory } from '../../utils/menuHelpers'
import { CategoryIcon } from '../common/CategoryIcon'
import { MenuImage } from '../common/MenuImage'
import { MenuItemCard } from './MenuItemCard'

interface MenuSectionProps {
  category: MenuCategory
  defaultCurrency: string
  activeLanguage: string
  favoriteIds: Set<string>
  onToggleFavorite: (itemId: string) => void
  onSelectItem: (item: MenuItem) => void
}

export function MenuSection({
  category,
  defaultCurrency,
  activeLanguage,
  favoriteIds,
  onToggleFavorite,
  onSelectItem,
}: MenuSectionProps) {
  const localized = getLocalizedCategory(category, activeLanguage)

  return (
    <section
      id={`category-${category.id}`}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-20 pt-10 first:pt-6 sm:pt-12"
    >
      {category.image ? (
        <div className="mb-6 h-36 w-full overflow-hidden rounded-lg border border-white/[0.08] sm:h-48">
          <MenuImage src={category.image} alt={localized.name} />
        </div>
      ) : null}

      <div className="mb-6 text-center sm:mb-7">
        <div className="inline-flex items-center justify-center gap-2.5">
          <CategoryIcon
            name={category.icon}
            className="h-5 w-5 text-[#D8BA73]/90"
          />
          <h2
            id={`heading-${category.id}`}
            className="font-display text-2xl font-medium tracking-wide text-[#F4F1EA] sm:text-3xl"
          >
            {localized.name}
          </h2>
        </div>

        {localized.description ? (
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#9B978E] sm:text-sm">
            {localized.description}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {category.items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            defaultCurrency={defaultCurrency}
            activeLanguage={activeLanguage}
            isFavorite={favoriteIds.has(item.id)}
            onToggleFavorite={onToggleFavorite}
            onSelect={onSelectItem}
          />
        ))}
      </div>
    </section>
  )
}
