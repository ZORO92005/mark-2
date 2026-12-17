import { PAGES } from '../data/pages';

interface ProgressDotsProps {
  activePage: number;
  onSelectPage: (index: number) => void;
}

export function ProgressDots({ activePage, onSelectPage }: ProgressDotsProps) {
  return (
    <aside
      aria-label="Page progress navigation"
      className="fixed right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-3 sm:right-6 lg:right-8"
    >
      <div className="glass-surface flex flex-col items-center gap-3 rounded-full px-2 py-3.5">
        {PAGES.map((page, index) => {
          const isActive = activePage === index;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => onSelectPage(index)}
              aria-label={`Jump to Page ${page.indexLabel}: ${page.heading}`}
              className="group relative flex cursor-pointer items-center justify-center p-1"
            >
              {/* Hover label */}
              <span className="pointer-events-none absolute right-8 hidden whitespace-nowrap rounded-full border border-white/10 bg-[#0b0b0c]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#f5f2eb] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 md:block">
                {page.indexLabel} · {page.navLabel}
              </span>

              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3.5 w-1.5 bg-[#d4a373] shadow-[0_0_10px_rgba(212,163,115,0.75)]'
                    : 'h-1.5 w-1.5 bg-[#b5afa6]/45 group-hover:bg-[#f5f2eb]/85'
                }`}
              />
            </button>
          );
        })}
      </div>

      <span className="hidden pr-1 text-[10px] font-medium tracking-[0.22em] text-[#b5afa6] sm:block">
        {PAGES[activePage]?.indexLabel ?? '01'} / 07
      </span>
    </aside>
  );
}
