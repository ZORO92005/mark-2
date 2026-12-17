import { PAGES } from '../data/pages';

interface NavbarProps {
  activePage: number;
  onSelectPage: (index: number) => void;
  onOpenViewing: () => void;
}

export function Navbar({ activePage, onSelectPage, onOpenViewing }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-10">
      <nav
        aria-label="Primary architectural navigation"
        className="glass-surface mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-6 sm:py-3"
      >
        {/* Left: Minimalist serif wordmark */}
        <button
          type="button"
          onClick={() => onSelectPage(0)}
          className="cursor-pointer font-serif-editorial text-xl font-medium tracking-[0.14em] text-[#f5f2eb] transition-opacity hover:opacity-80 sm:text-2xl"
        >
          mark2
        </button>

        {/* Center: Quick-jump links for the 7 pages */}
        <div className="hidden items-center gap-1.5 xl:flex">
          {PAGES.map((page, index) => {
            const isActive = activePage === index;
            return (
              <div key={page.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => onSelectPage(index)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] tracking-[0.08em] transition-all duration-300 ${
                    isActive
                      ? 'bg-[#d4a373]/15 text-[#d4a373]'
                      : 'text-[#b5afa6] hover:text-[#f5f2eb]'
                  }`}
                >
                  <span className="mr-1 font-medium opacity-75">
                    {page.indexLabel}
                  </span>
                  <span>{page.navLabel}</span>
                </button>
                {index < PAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-0.5 text-[10px] text-white/20"
                  >
                    |
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact mobile/tablet indicator */}
        <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#b5afa6] xl:hidden">
          <span className="text-[#d4a373]">
            {PAGES[activePage]?.indexLabel ?? '01'}
          </span>
          <span className="text-white/25">/</span>
          <span className="uppercase text-[#f5f2eb]">
            {PAGES[activePage]?.navLabel ?? 'Lounge'}
          </span>
        </div>

        {/* Right: Private Viewing CTA */}
        <button
          type="button"
          onClick={onOpenViewing}
          className="cursor-pointer rounded-full border border-[#d4a373]/45 bg-[#d4a373]/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f5f2eb] transition-all duration-300 hover:border-[#d4a373] hover:bg-[#d4a373]/25 sm:px-4"
        >
          Private Viewing
        </button>
      </nav>
    </header>
  );
}
