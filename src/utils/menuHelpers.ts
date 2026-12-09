import type { MenuCategory, MenuItem, OpeningHourEntry } from '../data/menuData'

/**
 * Formats an item price and currency cleanly.
 * Returns null if price is not set yet.
 */
export function formatPrice(
  price: number | null | undefined,
  currency = 'RWF',
): string | null {
  if (price === null || price === undefined || Number.isNaN(price)) {
    return null
  }

  const formattedNumber = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)

  if (!currency) {
    return formattedNumber
  }

  if (currency === '$' || currency === '€' || currency === '£') {
    return `${currency}${formattedNumber}`
  }

  return `${formattedNumber} ${currency}`
}

/**
 * Returns localized category fields when a matching translation exists,
 * falling back to the base category content.
 */
export function getLocalizedCategory(
  category: MenuCategory,
  language?: string,
): { name: string; description: string | null } {
  const translation = language ? category.translations?.[language] : undefined
  return {
    name: translation?.name ?? category.name,
    description: translation?.description ?? category.description ?? null,
  }
}

/**
 * Returns localized item fields when a matching translation exists,
 * falling back to the base item content.
 */
export function getLocalizedItem(
  item: MenuItem,
  language?: string,
): {
  name: string
  description: string | null
  ingredients: string[]
  dietaryInfo: string[]
} {
  const translation = language ? item.translations?.[language] : undefined
  return {
    name: translation?.name ?? item.name,
    description: translation?.description ?? item.description ?? null,
    ingredients: translation?.ingredients ?? item.ingredients ?? [],
    dietaryInfo: translation?.dietaryInfo ?? item.dietaryInfo ?? [],
  }
}

/**
 * Expands opening hour entries into display rows, supporting both a single
 * `hours` value and separate `dailyHours` / `weekendHours` fields.
 */
export function getOpeningHourRows(
  openingHours?: OpeningHourEntry[],
): Array<{ label: string; hours: string }> {
  if (!openingHours?.length) {
    return []
  }

  return openingHours.flatMap((entry) => {
    const rows: Array<{ label: string; hours: string }> = []

    if (entry.hours) {
      rows.push({ label: entry.days, hours: entry.hours })
    }
    if (entry.dailyHours) {
      rows.push({
        label: entry.weekendHours ? 'Weekdays' : entry.days,
        hours: entry.dailyHours,
      })
    }
    if (entry.weekendHours) {
      rows.push({ label: 'Weekend', hours: entry.weekendHours })
    }

    return rows
  })
}
