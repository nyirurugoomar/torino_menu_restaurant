import { useState } from 'react'
import { Globe, Heart } from 'lucide-react'
import type { RestaurantInfo } from '../../data/menuData'

interface HeaderProps {
  restaurant: RestaurantInfo
  activeLanguage: string
  onLanguageChange: (languageCode: string) => void
  favoritesOnly: boolean
  favoritesCount: number
  onToggleFavoritesOnly: () => void
}

export function Header({
  restaurant,
  activeLanguage,
  onLanguageChange,
  favoritesOnly,
  favoritesCount,
  onToggleFavoritesOnly,
}: HeaderProps) {
  const [logoFailed, setLogoFailed] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)
  const languages = restaurant.languages ?? []
  const showLanguageSelector = languages.length > 1
  const showLogo = Boolean(restaurant.logo && !logoFailed)
  const showHero = Boolean(restaurant.heroImage && !heroFailed)

  return (
    <header className="relative bg-[#0A0A0C]">
      {/* Atmospheric top banner */}
      <div className="relative h-44 w-full overflow-hidden sm:h-56 lg:h-64">
        {showHero ? (
          <img
            src={restaurant.heroImage ?? undefined}
            alt=""
            aria-hidden="true"
            onError={() => setHeroFailed(true)}
            className="h-full w-full object-cover object-[50%_26%] opacity-90 saturate-110"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-gradient-to-br from-[#2B1D12] via-[#151210] to-[#0A0A0C]"
          />
        )}

        {/* Warm dark vignette + seamless bottom fade into page canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-[#0A0A0C]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,12,0.65)_100%)]"
        />

        {/* Top bar controls inside banner */}
        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
          <div>
            {showLanguageSelector ? (
              <div className="relative">
                <label htmlFor="language-selector" className="sr-only">
                  Select menu language
                </label>
                <div className="flex items-center gap-1.5 rounded-[4px] border border-white/15 bg-[#121318]/90 px-3 py-1.5 text-xs text-[#F4F1EA] backdrop-blur-md">
                  <Globe
                    className="h-3.5 w-3.5 text-[#D8BA73]"
                    aria-hidden="true"
                  />
                  <select
                    id="language-selector"
                    value={activeLanguage}
                    onChange={(e) => onLanguageChange(e.target.value)}
                    className="cursor-pointer bg-transparent pr-1 font-medium text-[#F4F1EA] focus:outline-none"
                  >
                    {languages.map((lang) => (
                      <option
                        key={lang.code}
                        value={lang.code}
                        className="bg-[#121318] text-[#F4F1EA]"
                      >
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onToggleFavoritesOnly}
            aria-pressed={favoritesOnly}
            aria-label={
              favoritesOnly
                ? 'Show all menu dishes'
                : `Show saved favorites (${favoritesCount})`
            }
            title={
              favoritesOnly
                ? 'Showing saved dishes (click to show all)'
                : 'Filter saved dishes'
            }
            className={`relative flex h-9 cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 text-xs font-medium backdrop-blur-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73] ${
              favoritesOnly
                ? 'border-[#D8BA73] bg-[#D8BA73] text-[#111216]'
                : 'border-white/15 bg-[#121318]/90 text-[#F4F1EA] hover:border-white/30'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            {favoritesCount > 0 ? (
              <span className="tabular-nums">{favoritesCount}</span>
            ) : null}
          </button>
        </div>
      </div>

      {/* Overlapping centered identity card */}
      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-4 sm:-mt-16 sm:px-6">
        <div className="mx-auto flex w-fit max-w-full flex-col items-center rounded-[4px] border border-white/[0.08] bg-[#111216] px-7 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:px-10 sm:py-5">
          {showLogo ? (
            <>
              <img
                src={restaurant.logo ?? undefined}
                alt={restaurant.name}
                onError={() => setLogoFailed(true)}
                className="h-11 w-auto object-contain sm:h-14"
              />
              <h1 className="sr-only">{restaurant.name}</h1>
            </>
          ) : (
            <h1 className="font-display text-2xl font-semibold tracking-[0.18em] uppercase text-[#F4F1EA] sm:text-3xl">
              {restaurant.name}
            </h1>
          )}

          {restaurant.tagline ? (
            <p className="mt-1.5 text-center text-[11px] tracking-[0.2em] uppercase text-[#9B978E]">
              {restaurant.tagline}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  )
}
