import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  isReady: boolean;
  progress: number;
}

export function Preloader({ isReady, progress }: PreloaderProps) {
  return (
    <AnimatePresence>
      {!isReady && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0b0c] px-6"
          aria-label="Loading mark2 experience"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-serif-editorial text-4xl font-normal tracking-[0.18em] text-[#f5f2eb] sm:text-5xl">
                mark2
              </span>
              <span className="text-[10px] uppercase tracking-[0.34em] text-[#b5afa6]">
                Desert Architectural Study
              </span>
            </div>

            <div className="w-48 sm:w-56">
              <div className="h-[1px] w-full overflow-hidden bg-white/12">
                <motion.div
                  className="h-full bg-[#d4a373]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.max(8, Math.min(100, progress))}%` }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.22em] text-[#b5afa6]/80">
                <span>LOADING RESIDENCE</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
