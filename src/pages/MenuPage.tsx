import { useCallback, useMemo, useState } from 'react'
import { EmptyState } from '../components/common/EmptyState'
import { BottomDock, type PageTab } from '../components/layout/BottomDock'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { VisitView } from '../components/layout/VisitView'
import { CategoryNavigation } from '../components/menu/CategoryNavigation'
import { MenuItemDetails } from '../components/menu/MenuItemDetails'
import { MenuSearch } from '../components/menu/MenuSearch'
import { MenuSection } from '../components/menu/MenuSection'
import { menuCategories, restaurantInfo } from '../data/menuData'
import type { MenuItem } from '../data/menuData'
import { useActiveCategory } from '../hooks/useActiveCategory'
import { useMenuSearch } from '../hooks/useMenuSearch'

export function MenuPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [activeTab, setActiveTab] = useState<PageTab>('list')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('torino-favorite-dishes')
      return saved ? new Set(JSON.parse(saved) as string[]) : new Set()
    } catch {
      return new Set()
    }
  })
  const [activeLanguage, setActiveLanguage] = useState(
    restaurantInfo.defaultLanguage ?? 'en',
  )

  const toggleFavorite = useCallback((itemId: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) {
        next.delete(itemId)
      } else {
        next.add(itemId)
      }
      try {
        localStorage.setItem(
          'torino-favorite-dishes',
          JSON.stringify(Array.from(next)),
        )
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      return next
    })
  }, [])

  const {
    filteredCategories: searchedCategories,
    hasActiveSearch,
  } = useMenuSearch(menuCategories, searchQuery, activeLanguage)

  const visibleCategories = useMemo(() => {
    if (!favoritesOnly) return searchedCategories
    return searchedCategories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => favoriteIds.has(item.id)),
      }))
      .filter((category) => category.items.length > 0)
  }, [searchedCategories, favoritesOnly, favoriteIds])

  const visibleItemsCount = useMemo(
    () =>
      visibleCategories.reduce(
        (sum, category) => sum + category.items.length,
        0,
      ),
    [visibleCategories],
  )

  const visibleCategoryIds = useMemo(
    () => visibleCategories.map((category) => category.id),
    [visibleCategories],
  )

  const { activeCategoryId, scrollToCategory } = useActiveCategory(
    visibleCategoryIds,
    80,
  )

  return (
    <div className="flex min-h-svh flex-col bg-[#0A0A0C] text-[#F4F1EA]">
      <a
        href="#menu-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-[#D8BA73] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111216]"
      >
        Skip to menu
      </a>

      <Header
        restaurant={restaurantInfo}
        activeLanguage={activeLanguage}
        onLanguageChange={setActiveLanguage}
        favoritesOnly={favoritesOnly}
        favoritesCount={favoriteIds.size}
        onToggleFavoritesOnly={() => {
          setActiveTab('list')
          setFavoritesOnly((prev) => !prev)
        }}
      />

      {activeTab === 'list' ? (
        <>
          <MenuSearch
            query={searchQuery}
            onQueryChange={setSearchQuery}
            matchingCount={visibleItemsCount}
            hasActiveSearch={hasActiveSearch || favoritesOnly}
          />

          <CategoryNavigation
            categories={visibleCategories}
            activeCategoryId={activeCategoryId}
            onSelectCategory={scrollToCategory}
            activeLanguage={activeLanguage}
          />

          <main
            id="menu-content"
            className="mx-auto w-full max-w-6xl flex-1 px-4 pb-6 sm:px-6"
          >
            {visibleCategories.length === 0 ? (
              <EmptyState
                query={searchQuery}
                favoritesOnly={favoritesOnly}
                onReset={() => {
                  setSearchQuery('')
                  setFavoritesOnly(false)
                }}
              />
            ) : (
              <div>
                {visibleCategories.map((category) => (
                  <MenuSection
                    key={category.id}
                    category={category}
                    defaultCurrency={restaurantInfo.currency}
                    activeLanguage={activeLanguage}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={toggleFavorite}
                    onSelectItem={setSelectedItem}
                  />
                ))}
              </div>
            )}
          </main>
        </>
      ) : (
        <main id="menu-content" className="flex-1">
          <VisitView
            restaurant={restaurantInfo}
            onBackToMenu={() => setActiveTab('list')}
          />
        </main>
      )}

      <Footer restaurant={restaurantInfo} />

      <BottomDock activeTab={activeTab} onSelectTab={setActiveTab} />

      <MenuItemDetails
        item={selectedItem}
        defaultCurrency={restaurantInfo.currency}
        activeLanguage={activeLanguage}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
