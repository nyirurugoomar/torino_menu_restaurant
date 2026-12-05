import { useEffect, useRef } from 'react'
import { Clock, X } from 'lucide-react'
import type { MenuItem } from '../../data/menuData'
import { formatPrice, getLocalizedItem } from '../../utils/menuHelpers'
import { Badge } from '../common/Badge'
import { MenuImage } from '../common/MenuImage'

interface MenuItemDetailsProps {
  item: MenuItem | null
  defaultCurrency: string
  activeLanguage: string
  onClose: () => void
}

export function MenuItemDetails({
  item,
  defaultCurrency,
  activeLanguage,
  onClose,
}: MenuItemDetailsProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!item) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 10)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus()
    }
  }, [item, onClose])

  if (!item) return null

  const localized = getLocalizedItem(item, activeLanguage)
  const formattedPrice = formatPrice(
    item.price,
    item.currency ?? defaultCurrency,
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-details-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90svh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#131317] shadow-2xl sm:max-w-xl sm:rounded-3xl"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#1A1A20]">
          <MenuImage
            src={item.image}
            alt={localized.name}
            loading="eager"
            fallbackLabel="Photograph unavailable"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#131317] to-transparent"
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/65 text-[#F4F1EA] backdrop-blur-md transition hover:border-[#D4A56A]/60 hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A56A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pt-2 pb-6 sm:px-7 sm:pb-7">
          {(item.badge || item.preparationTime) && (
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              {item.badge ? <Badge label={item.badge} size="md" /> : null}
              {item.preparationTime ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#C8C3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#D4A56A]" aria-hidden="true" />
                  {item.preparationTime}
                </span>
              ) : null}
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <h2
              id="item-details-title"
              className="font-display text-3xl font-semibold leading-tight text-[#F4F1EA]"
            >
              {localized.name}
            </h2>
            {formattedPrice ? (
              <span className="shrink-0 pt-1 text-lg font-semibold tabular-nums text-[#E8C491]">
                {formattedPrice}
              </span>
            ) : null}
          </div>

          {localized.description ? (
            <p className="mt-3 text-sm leading-relaxed text-[#C8C3B8] sm:text-base">
              {localized.description}
            </p>
          ) : null}

          {localized.ingredients.length > 0 ? (
            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A56A]">
                Ingredients
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {localized.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-white/10 bg-[#1B1B21] px-3 py-1 text-xs text-[#E6E1D6]"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {localized.dietaryInfo.length > 0 ? (
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A56A]">
                Dietary Information
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {localized.dietaryInfo.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
