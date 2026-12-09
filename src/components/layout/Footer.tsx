import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { RestaurantInfo } from '../../data/menuData'
import { getOpeningHourRows } from '../../utils/menuHelpers'

interface FooterProps {
  restaurant: RestaurantInfo
}

export function Footer({ restaurant }: FooterProps) {
  const currentYear = new Date().getFullYear()
  const hasContactInfo = Boolean(
    restaurant.address || restaurant.phone || restaurant.email,
  )
  const openingHourRows = getOpeningHourRows(restaurant.openingHours)
  const hasHours = openingHourRows.length > 0
  const hasSocials = Boolean(
    restaurant.socialLinks && restaurant.socialLinks.length > 0,
  )

  return (
    <footer className="mt-16 border-t border-white/[0.07] bg-[#08080A]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:px-6 sm:pt-12 sm:pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold tracking-wide text-[#F4F1EA]">
              {restaurant.name}
            </p>
            {restaurant.tagline ? (
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#9B978E]">
                {restaurant.tagline}
              </p>
            ) : null}
          </div>

          {hasContactInfo ? (
            <div className="space-y-2.5 text-sm text-[#9B978E]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A56A]">
                Visit & Contact
              </h2>
              {restaurant.address ? (
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A56A]/80"
                    aria-hidden="true"
                  />
                  <span>{restaurant.address}</span>
                </p>
              ) : null}
              {restaurant.phone ? (
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D4A56A]/80"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${restaurant.phone.replace(/\s+/g, '')}`}
                    className="transition hover:text-[#F4F1EA]"
                  >
                    {restaurant.phone}
                  </a>
                </p>
              ) : null}
              {restaurant.email ? (
                <p className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#D4A56A]/80"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${restaurant.email}`}
                    className="transition hover:text-[#F4F1EA]"
                  >
                    {restaurant.email}
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}

          {hasHours || hasSocials ? (
            <div className="space-y-4 text-sm text-[#9B978E]">
              {hasHours ? (
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A56A]">
                    Opening Hours
                  </h2>
                  <ul className="space-y-1.5">
                    {openingHourRows.map((entry) => (
                      <li
                        key={`${entry.label}-${entry.hours}`}
                        className="flex items-center justify-between gap-4"
                      >
                        <span className="flex items-center gap-2">
                          <Clock
                            className="h-3.5 w-3.5 text-[#D4A56A]/75"
                            aria-hidden="true"
                          />
                          {entry.label}
                        </span>
                        <span className="text-[#F4F1EA]/90">{entry.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {hasSocials ? (
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A56A]">
                    Follow Us
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.socialLinks?.map((link) => (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-white/10 bg-[#141418] px-3 py-1 text-xs font-medium text-[#F4F1EA] transition hover:border-[#D4A56A]/50 hover:text-[#D4A56A]"
                      >
                        {link.label ?? link.platform}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-xs text-[#9B978E]/80">
          <p>
            &copy; {currentYear} {restaurant.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
