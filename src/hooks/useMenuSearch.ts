import { useMemo } from 'react'
import type { MenuCategory } from '../data/menuData'
import { getLocalizedItem } from '../utils/menuHelpers'

interface UseMenuSearchResult {
  filteredCategories: MenuCategory[]
  totalItemsCount: number
  matchingItemsCount: number
  hasActiveSearch: boolean
}

/**
 * Filters menu categories and items in real time by item name and description.
 */
export function useMenuSearch(
  categories: MenuCategory[],
  query: string,
  language?: string,
): UseMenuSearchResult {
  return useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const totalItemsCount = categories.reduce(
      (sum, category) => sum + category.items.length,
      0,
    )

    if (!normalizedQuery) {
      return {
        filteredCategories: categories,
        totalItemsCount,
        matchingItemsCount: totalItemsCount,
        hasActiveSearch: false,
      }
    }

    const filteredCategories = categories
      .map((category) => {
        const matchingItems = category.items.filter((item) => {
          const localized = getLocalizedItem(item, language)
          const nameMatch = localized.name.toLowerCase().includes(normalizedQuery)
          const descriptionMatch = (localized.description ?? '')
            .toLowerCase()
            .includes(normalizedQuery)
          return nameMatch || descriptionMatch
        })

        return {
          ...category,
          items: matchingItems,
        }
      })
      .filter((category) => category.items.length > 0)

    const matchingItemsCount = filteredCategories.reduce(
      (sum, category) => sum + category.items.length,
      0,
    )

    return {
      filteredCategories,
      totalItemsCount,
      matchingItemsCount,
      hasActiveSearch: true,
    }
  }, [categories, query, language])
}
