import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'

interface MenuImageProps {
  src?: string | null
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  fallbackLabel?: string
  fit?: 'contain' | 'cover'
}

/**
 * Renders a food or category photograph with a graceful fallback when the
 * image path is missing or fails to load.
 */
export function MenuImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
  fit = 'contain',
}: MenuImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const hasValidSrc = Boolean(src && src !== failedSrc)

  if (!hasValidSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B1B21] via-[#141419] to-[#0E0E12] text-[#9B978E] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,165,106,0.12),transparent_68%)]"
        />
        <UtensilsCrossed
          className="relative h-6 w-6 text-[#D4A56A]/60"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        {fallbackLabel ? (
          <span className="relative mt-2 px-3 text-center text-[11px] font-medium tracking-wide text-[#9B978E]/80">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    )
  }

  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain'

  return (
    <img
      src={src ?? undefined}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src ?? null)}
      className={`h-full w-full ${fitClass} ${className}`}
    />
  )
}
