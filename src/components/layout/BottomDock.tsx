import { Info, Utensils } from 'lucide-react'

export type PageTab = 'list' | 'visit'

interface BottomDockProps {
  activeTab: PageTab
  onSelectTab: (tab: PageTab) => void
}

export function BottomDock({ activeTab, onSelectTab }: BottomDockProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
      <div
        role="tablist"
        aria-label="Menu view switcher"
        className="pointer-events-auto inline-flex overflow-hidden rounded-[4px] border border-white/10 bg-[#14151A]/95 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'list'}
          onClick={() => onSelectTab('list')}
          className={`inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D8BA73] ${
            activeTab === 'list'
              ? 'bg-[#D8BA73] text-[#111216]'
              : 'text-[#E6E3DC] hover:bg-white/[0.06]'
          }`}
        >
          <Utensils className="h-4 w-4" aria-hidden="true" />
          List
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'visit'}
          onClick={() => onSelectTab('visit')}
          className={`inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D8BA73] ${
            activeTab === 'visit'
              ? 'bg-[#D8BA73] text-[#111216]'
              : 'text-[#E6E3DC] hover:bg-white/[0.06]'
          }`}
        >
          <Info className="h-4 w-4" aria-hidden="true" />
          Visit
        </button>
      </div>
    </div>
  )
}
