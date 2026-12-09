import { Clock, Mail, MapPin, Phone, Utensils } from 'lucide-react'
import type { RestaurantInfo } from '../../data/menuData'
import { getOpeningHourRows } from '../../utils/menuHelpers'

interface VisitViewProps {
  restaurant: RestaurantInfo
  onBackToMenu: () => void
}

export function VisitView({ restaurant, onBackToMenu }: VisitViewProps) {
  const hasContactInfo = Boolean(
    restaurant.address || restaurant.phone || restaurant.email,
  )
  const openingHourRows = getOpeningHourRows(restaurant.openingHours)
  const hasHours = openingHourRows.length > 0
  const hasSocials = Boolean(
    restaurant.socialLinks && restaurant.socialLinks.length > 0,
  )
  const hasAnyDetails = hasContactInfo || hasHours || hasSocials

  return (
    <section
      aria-labelledby="visit-heading"
      className="mx-auto my-8 max-w-2xl px-4 sm:my-12"
    >
      <div className="rounded-lg border border-white/[0.08] bg-[#111216] p-6 sm:p-8">
        <div className="text-center">
          <h2
            id="visit-heading"
            className="font-display text-3xl font-medium tracking-wide text-[#F4F1EA]"
          >
            Visit {restaurant.name}
          </h2>
          {restaurant.tagline ? (
            <p className="mt-2 text-sm text-[#9B978E]">{restaurant.tagline}</p>
          ) : null}
        </div>

        {hasAnyDetails ? (
          <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-6 text-sm text-[#9B978E]">
            {hasContactInfo ? (
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D8BA73]">
                  Location & Contact
                </h3>
                {restaurant.address ? (
                  <p className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D8BA73]"
                      aria-hidden="true"
                    />
                    <span className="text-[#F4F1EA]">{restaurant.address}</span>
                  </p>
                ) : null}
                {restaurant.phone ? (
                  <p className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#D8BA73]"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${restaurant.phone.replace(/\s+/g, '')}`}
                      className="text-[#F4F1EA] transition hover:text-[#D8BA73]"
                    >
                      {restaurant.phone}
                    </a>
                  </p>
                ) : null}
                {restaurant.email ? (
                  <p className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#D8BA73]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${restaurant.email}`}
                      className="text-[#F4F1EA] transition hover:text-[#D8BA73]"
                    >
                      {restaurant.email}
                    </a>
                  </p>
                ) : null}
              </div>
            ) : null}

            {hasHours ? (
              <div className="space-y-2.5 border-t border-white/[0.08] pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D8BA73]">
                  Opening Hours
                </h3>
                <ul className="space-y-2">
                  {openingHourRows.map((entry) => (
                    <li
                      key={`${entry.label}-${entry.hours}`}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="flex items-center gap-2.5">
                        <Clock
                          className="h-4 w-4 text-[#D8BA73]/80"
                          aria-hidden="true"
                        />
                        {entry.label}
                      </span>
                      <span className="font-medium text-[#F4F1EA]">
                        {entry.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {hasSocials ? (
              <div className="space-y-2.5 border-t border-white/[0.08] pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D8BA73]">
                  Connect
                </h3>
                <div className="flex flex-wrap gap-2">
                  {restaurant.socialLinks?.map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-[4px] border border-white/10 bg-[#16171C] px-3.5 py-1.5 text-xs font-medium text-[#F4F1EA] transition hover:border-[#D8BA73]/50 hover:text-[#D8BA73]"
                    >
                      {link.label ?? link.platform}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-6 border-t border-white/[0.08] pt-6 text-center">
            <p className="text-sm leading-relaxed text-[#9B978E]">
              Address, contact details, and opening hours will be published here
              soon.
            </p>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#D8BA73] px-5 py-2.5 text-sm font-medium text-[#111216] transition hover:bg-[#e2c786] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73]"
          >
            <Utensils className="h-4 w-4" aria-hidden="true" />
            Browse Menu
          </button>
        </div>
      </div>
    </section>
  )
}
