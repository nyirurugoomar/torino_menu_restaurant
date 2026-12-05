import { Search, X } from 'lucide-react'

interface MenuSearchProps {
  query: string
  onQueryChange: (value: string) => void
  matchingCount: number
  hasActiveSearch: boolean
}

export function MenuSearch({
  query,
  onQueryChange,
  matchingCount,
  hasActiveSearch,
}: MenuSearchProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-3 sm:px-6 sm:pt-7 sm:pb-4">
      <div className="relative">
        <label htmlFor="menu-search-input" className="sr-only">
          Search the menu
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8F8B82]"
          aria-hidden="true"
        />
        <input
          id="menu-search-input"
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search the menu..."
          autoComplete="off"
          className="w-full rounded-[4px] border border-white/[0.1] bg-[#111216] py-2.5 pr-10 pl-11 text-sm text-[#F4F1EA] placeholder-[#8F8B82] transition focus:border-[#D8BA73]/60 focus:bg-[#15161B] focus:outline-none sm:py-3"
        />
        {query.length > 0 ? (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] text-[#8F8B82] transition hover:bg-white/10 hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-[#D8BA73]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {hasActiveSearch ? (
        <p
          aria-live="polite"
          className="mt-2 text-center text-xs text-[#9B978E]"
        >
          {matchingCount} {matchingCount === 1 ? 'dish' : 'dishes'} matching “
          {query.trim()}”
        </p>
      ) : null}
    </div>
  )
}
