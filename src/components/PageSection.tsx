import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Download, Plus } from 'lucide-react';
import type { ArchitecturalPage, HotspotNote } from '../data/pages';
import { PrivateViewingForm } from './ViewingModal';

interface PageSectionProps {
  page: ArchitecturalPage;
  isActive: boolean;
  onJumpToPage: (index: number) => void;
  onDownloadSpecSheet: () => void;
}

function InteractiveHotspot({
  hotspot,
  isActive,
}: {
  hotspot: HotspotNote;
  isActive: boolean;
}) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isOpen = isActive && (pinned || hovered);

  return (
    <div
      className={`pointer-events-auto absolute z-20 ${hotspot.positionClass}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => setPinned((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={`Inspect ${hotspot.title}`}
          className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0b0b0c]/65 text-[#f5f2eb] backdrop-blur-md transition-all duration-300 hover:border-[#d4a373] hover:bg-[#d4a373]/20"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-[#d4a373]/25 [animation-duration:2.8s]"
          />
          <Plus
            className={`h-4 w-4 transition-transform duration-300 ${
              isOpen ? 'rotate-45 text-[#d4a373]' : 'text-[#f5f2eb]'
            }`}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`glass-surface-strong absolute z-30 w-56 rounded-xl p-3.5 text-left shadow-2xl sm:w-72 ${hotspot.popoverPositionClass}`}
            >
              <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#d4a373]">
                {hotspot.label}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#f5f2eb]">
                {hotspot.note}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const contentVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function PageSection({
  page,
  isActive,
  onJumpToPage,
  onDownloadSpecSheet,
}: PageSectionProps) {
  const animState = isActive ? 'visible' : 'hidden';

  return (
    <section
      id={`page-${page.indexLabel}`}
      aria-label={`Page ${page.indexLabel}: ${page.heading}`}
      className={`relative flex h-screen w-screen shrink-0 flex-col justify-end overflow-hidden px-5 pt-24 sm:px-10 md:px-14 lg:px-20 pr-14 sm:pr-24 ${
        page.layout === 'bottom-left-hero'
          ? 'pb-24 sm:pb-14'
          : 'pb-10 sm:pb-12 lg:pb-14'
      }`}
    >
      {/* Interactive Hotspot (Pages 02 & 04) */}
      {page.hotspot && (
        <InteractiveHotspot hotspot={page.hotspot} isActive={isActive} />
      )}

      {/* PAGE 01 — Bottom-left hero + Scroll to enter cue */}
      {page.layout === 'bottom-left-hero' && (
        <>
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate={animState}
            className="max-w-xl"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
                {page.indexLabel} · Residence Overview
              </span>
              <span className="h-[1px] w-10 bg-[#d4a373]/50" />
            </div>

            <h1 className="font-serif-editorial text-4xl font-normal leading-[1.02] tracking-tight text-[#f5f2eb] sm:text-6xl lg:text-7xl">
              {page.heading}
            </h1>

            <p className="mt-3 text-base font-light tracking-wide text-[#f5f2eb]/90 sm:text-lg">
              {page.subtitle}
            </p>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
              {page.description}
            </p>

            {page.specs && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {page.specs.map((spec) => (
                  <span
                    key={spec}
                    className="glass-surface rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.1em] text-[#f5f2eb]/90"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Bottom-center Scroll to enter cue */}
          <motion.button
            type="button"
            onClick={() => onJumpToPage(1)}
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-[#b5afa6] transition-colors hover:text-[#f5f2eb] sm:bottom-6"
          >
            <span className="text-[10px] uppercase tracking-[0.28em]">
              Scroll to enter
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#d4a373]" />
            </motion.span>
          </motion.button>
        </>
      )}

      {/* PAGE 02 — Left-aligned editorial block + translucent glass highlight card */}
      {page.layout === 'left-glass-card' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="mt-auto mb-2 flex max-w-xl flex-col gap-5 sm:my-auto"
        >
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
              {page.indexLabel} · Interior Sequence
            </span>
            <h2 className="mt-2 font-serif-editorial text-4xl font-normal leading-[1.05] text-[#f5f2eb] sm:text-5xl lg:text-6xl">
              {page.heading}
            </h2>
            <p className="mt-2.5 text-base font-light text-[#f5f2eb]/90 sm:text-lg">
              {page.subtitle}
            </p>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
              {page.description}
            </p>
          </div>

          {page.highlightMetrics && (
            <div className="glass-surface max-w-md rounded-2xl p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#d4a373]">
                  {page.highlightTitle}
                </span>
                <span className="text-[10px] tracking-[0.16em] text-[#b5afa6]">
                  Hover (+) in scene
                </span>
              </div>
              <dl className="flex flex-col gap-2">
                {page.highlightMetrics.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#b5afa6]">{item.label}</dt>
                    <dd className="text-right font-medium text-[#f5f2eb]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </motion.div>
      )}

      {/* PAGE 03 — Right-aligned editorial heading with asymmetric framing */}
      {page.layout === 'right-asymmetric' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="my-auto ml-auto flex max-w-lg flex-col items-end text-right"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
            {page.indexLabel} · Structural Form
          </span>
          <h2 className="mt-2 font-serif-editorial text-4xl font-normal leading-[1.05] text-[#f5f2eb] sm:text-5xl lg:text-6xl">
            {page.heading}
          </h2>
          <p className="mt-2.5 text-base font-light text-[#f5f2eb]/90 sm:text-lg">
            {page.subtitle}
          </p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
            {page.description}
          </p>

          {page.materialTags && (
            <div className="mt-6 flex flex-wrap items-center justify-end gap-x-3 gap-y-2 rounded-2xl border border-white/12 bg-[#0b0b0c]/55 px-4 py-2.5 backdrop-blur-md">
              {page.materialTags.map((tag, idx) => (
                <div key={tag} className="flex items-center gap-3">
                  <span className="text-[11px] tracking-[0.08em] text-[#f5f2eb]">
                    {tag}
                  </span>
                  {idx < page.materialTags!.length - 1 && (
                    <span aria-hidden="true" className="text-[#d4a373]">
                      •
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* PAGE 04 — Bottom-left moody dark overlay with subtle brass divider line */}
      {page.layout === 'bottom-left-brass' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="max-w-lg rounded-2xl border border-white/10 bg-[#0b0b0c]/58 p-5 backdrop-blur-md sm:p-7"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
            {page.indexLabel} · Subterranean Wellness
          </span>
          <h2 className="mt-2 font-serif-editorial text-4xl font-normal leading-[1.05] text-[#f5f2eb] sm:text-5xl">
            {page.heading}
          </h2>
          <div className="my-3.5 h-[1px] w-20 bg-[#d4a373]" />
          <p className="text-base font-light text-[#f5f2eb]/90 sm:text-lg">
            {page.subtitle}
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
            {page.description}
          </p>
        </motion.div>
      )}

      {/* PAGE 05 — Centered minimalist statement typography */}
      {page.layout === 'centered-statement' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="mx-auto my-auto flex max-w-2xl flex-col items-center text-center"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#d4a373]">
            {page.indexLabel} · Twilight Panorama
          </span>
          <h2 className="mt-3 font-serif-editorial text-4xl font-normal leading-[1.04] text-[#f5f2eb] drop-shadow-md sm:text-6xl lg:text-7xl">
            {page.heading}
          </h2>
          <p className="mt-3 text-base font-light text-[#f5f2eb]/90 sm:text-lg">
            {page.subtitle}
          </p>
          <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#f5f2eb]/75 sm:text-sm">
            {page.description}
          </p>

          {page.specPill && (
            <div className="glass-surface mt-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-full px-5 py-2 text-[11px] tracking-[0.12em] text-[#f5f2eb]">
              <span>{page.specPill[0]}</span>
              <span className="text-[#d4a373]">|</span>
              <span>{page.specPill[1]}</span>
            </div>
          )}
        </motion.div>
      )}

      {/* PAGE 06 — Bottom-left editorial block + compact material palette card */}
      {page.layout === 'bottom-left-palette' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-lg">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
              {page.indexLabel} · Materiality &amp; Light
            </span>
            <h2 className="mt-2 font-serif-editorial text-4xl font-normal leading-[1.05] text-[#f5f2eb] sm:text-5xl lg:text-6xl">
              {page.heading}
            </h2>
            <p className="mt-2.5 text-base font-light text-[#f5f2eb]/90 sm:text-lg">
              {page.subtitle}
            </p>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
              {page.description}
            </p>
          </div>

          {page.swatches && (
            <div className="glass-surface w-full max-w-sm rounded-2xl p-4 sm:p-5">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#d4a373]">
                Material Palette
              </span>
              <div className="mt-3.5 grid grid-cols-3 gap-3">
                {page.swatches.map((swatch) => (
                  <div key={swatch.name} className="flex flex-col gap-2">
                    <div
                      className="h-12 w-full rounded-xl border border-white/15 shadow-inner"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div>
                      <p className="text-[11px] font-medium text-[#f5f2eb]">
                        {swatch.name}
                      </p>
                      <p className="text-[10px] font-mono text-[#b5afa6]">
                        {swatch.hex}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* PAGE 07 — Centered frosted-glass booking card + footer links */}
      {page.layout === 'centered-booking' && (
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate={animState}
          className="mx-auto my-auto flex w-full max-w-md flex-col items-center"
        >
          <div className="w-full rounded-2xl border border-white/15 bg-[#0f0f12]/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="text-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d4a373]">
                {page.indexLabel} · The Infinity Deck
              </span>
              <h2 className="mt-2 font-serif-editorial text-3xl font-normal text-[#f5f2eb] sm:text-4xl">
                {page.ctaHeadline}
              </h2>
              <p className="mt-1.5 mb-6 text-xs leading-relaxed text-[#b5afa6] sm:text-sm">
                {page.ctaSubtext}
              </p>
            </div>

            <PrivateViewingForm />
          </div>

          <div className="mt-5 flex items-center gap-4 text-[11px] tracking-[0.14em] text-[#b5afa6]">
            <button
              type="button"
              onClick={onDownloadSpecSheet}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#d4a373]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Spec Sheet</span>
            </button>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <button
              type="button"
              onClick={() => onJumpToPage(0)}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#d4a373]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top (01)</span>
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
