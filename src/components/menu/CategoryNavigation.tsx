import { useEffect, useRef } from 'react'
import type { MenuCategory } from '../../data/menuData'
import { getLocalizedCategory } from '../../utils/menuHelpers'
import { CategoryIcon } from '../common/CategoryIcon'

interface CategoryNavigationProps {
  categories: MenuCategory[]
  activeCategoryId: string
  onSelectCategory: (categoryId: string) => void
  activeLanguage: string
}

export function CategoryNavigation({
  categories,
  activeCategoryId,
  onSelectCategory,
  activeLanguage,
}: CategoryNavigationProps) {
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    const activeButton = buttonRefs.current[activeCategoryId]
    if (!activeButton) return

    activeButton.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeCategoryId])

  if (categories.length === 0) {
    return null
  }

  return (
    <div className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0A0A0C]/92 backdrop-blur-xl">
      <nav
        aria-label="Menu categories"
        className="no-scrollbar mx-auto max-w-6xl overflow-x-auto px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex w-max min-w-full items-center justify-center gap-2">
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId
            const localized = getLocalizedCategory(category, activeLanguage)

            return (
              <button
                key={category.id}
                ref={(el) => {
                  buttonRefs.current[category.id] = el
                }}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[4px] border px-4 py-2 text-xs font-medium tracking-wide transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73] sm:text-sm ${
                  isActive
                    ? 'border-[#D8BA73] bg-[#D8BA73] font-semibold text-[#111216] shadow-[0_4px_18px_rgba(216,186,115,0.2)]'
                    : 'border-white/[0.08] bg-[#16171C] text-[#E6E3DC] hover:border-white/20 hover:bg-[#1D1E25]'
                }`}
              >
                <CategoryIcon
                  name={category.icon}
                  className={`h-3.5 w-3.5 ${
                    isActive ? 'text-[#111216]' : 'text-[#D8BA73]'
                  }`}
                />
                {localized.name}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
