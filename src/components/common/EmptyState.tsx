import { Heart, SearchX } from 'lucide-react'

interface EmptyStateProps {
  query: string
  favoritesOnly?: boolean
  onReset: () => void
}

export function EmptyState({
  query,
  favoritesOnly = false,
  onReset,
}: EmptyStateProps) {
  const isEmptyFavorites = favoritesOnly && query.trim().length === 0

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto my-12 flex max-w-md flex-col items-center rounded-lg border border-white/[0.08] bg-[#111216] px-6 py-12 text-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D8BA73]/25 bg-[#D8BA73]/10 text-[#D8BA73]">
        {isEmptyFavorites ? (
          <Heart className="h-5 w-5" aria-hidden="true" />
        ) : (
          <SearchX className="h-5 w-5" aria-hidden="true" />
        )}
      </div>
      <h2 className="font-display text-2xl font-medium tracking-wide text-[#F4F1EA]">
        {isEmptyFavorites ? 'No saved dishes yet' : 'No matching dishes found'}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#9B978E]">
        {isEmptyFavorites ? (
          'Tap the heart icon on any dish card to save your favorites here.'
        ) : (
          <>
            Nothing on the menu matched{' '}
            <span className="font-medium text-[#F4F1EA]">
              “{query.trim()}”
            </span>
            . Try another dish name or clear your filter.
          </>
        )}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-[4px] bg-[#D8BA73] px-5 py-2.5 text-sm font-medium text-[#111216] transition hover:bg-[#e2c786] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BA73]"
      >
        {isEmptyFavorites ? 'Show all dishes' : 'Clear filters'}
      </button>
    </div>
  )
}
