import { ArrowUpRight, Clock, Heart } from 'lucide-react'
import type { MenuItem } from '../../data/menuData'
import { formatPrice, getLocalizedItem } from '../../utils/menuHelpers'
import { Badge } from '../common/Badge'
import { MenuImage } from '../common/MenuImage'

interface MenuItemCardProps {
  item: MenuItem
  defaultCurrency: string
  activeLanguage: string
  isFavorite: boolean
  onToggleFavorite: (itemId: string) => void
  onSelect: (item: MenuItem) => void
}

export function MenuItemCard({
  item,
  defaultCurrency,
  activeLanguage,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: MenuItemCardProps) {
  const localized = getLocalizedItem(item, activeLanguage)
  const formattedPrice = formatPrice(
    item.price,
    item.currency ?? defaultCurrency,
  )

  return (
    <article
      onClick={() => onSelect(item)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-white/[0.07] bg-[#111216] transition-all duration-200 hover:border-[#D8BA73]/45 hover:bg-[#16171D]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#0B0B0D]">
        <MenuImage
          src={item.image}
          alt={localized.name}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
        />

        {/* Subtle bottom edge vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
        />

        {/* Optional top-left badge */}
        {item.badge ? (
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1.5">
            <Badge label={item.badge} />
          </div>
        ) : null}

        {/* Top-right favorite toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite(item.id)
          }}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${localized.name} from favorites`
              : `Save ${localized.name} to favorites`
          }
          className={`absolute top-2.5 right-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73] ${
            isFavorite
              ? 'border-[#D8BA73]/60 bg-[#D8BA73]/25 text-[#D8BA73]'
              : 'border-white/15 bg-black/45 text-white/85 hover:border-white/35 hover:bg-black/65 hover:text-white'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium leading-snug text-[#F4F1EA] transition-colors group-hover:text-[#D8BA73] sm:text-[15px]">
              {localized.name}
            </h3>
            {formattedPrice ? (
              <span className="shrink-0 text-xs font-semibold tabular-nums text-[#D8BA73] sm:text-sm">
                {formattedPrice}
              </span>
            ) : null}
          </div>

          {localized.description ? (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9B978E]">
              {localized.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {item.preparationTime ? (
            <span className="inline-flex items-center gap-1 text-[11px] text-[#9B978E]">
              <Clock className="h-3 w-3 text-[#D8BA73]/80" aria-hidden="true" />
              {item.preparationTime}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(item)
            }}
            aria-label={`View details for ${localized.name}`}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9B978E] transition group-hover:text-[#D8BA73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73]"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
