import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Observer } from 'gsap/Observer';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PAGES } from './data/pages';
import { Preloader } from './components/Preloader';
import { VideoScrubber } from './components/VideoScrubber';
import { Navbar } from './components/Navbar';
import { ProgressDots } from './components/ProgressDots';
import { PageSection } from './components/PageSection';
import { ViewingModal } from './components/ViewingModal';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Observer);

export default function App() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const activePageRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const isModalOpenRef = useRef<boolean>(false);
  const lastGestureTimeRef = useRef<number>(0);

  const [activePage, setActivePage] = useState(0);
  const [loadProgress, setLoadProgress] = useState(12);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSpecToast, setShowSpecToast] = useState(false);

  useEffect(() => {
    isModalOpenRef.current = isModalOpen;
  }, [isModalOpen]);

  const goToPage = useCallback((targetIndex: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const clamped = Math.max(0, Math.min(PAGES.length - 1, targetIndex));
    if (clamped === activePageRef.current && !isTransitioningRef.current) return;

    isTransitioningRef.current = true;
    activePageRef.current = clamped;
    setActivePage(clamped);

    const targetY = clamped * window.innerHeight;
    gsap.killTweensOf(container);
    gsap.to(container, {
      scrollTo: { y: targetY, autoKill: false },
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => {
        const h = window.innerHeight || 1;
        scrollProgressRef.current = container.scrollTop / h;
      },
      onComplete: () => {
        scrollProgressRef.current = clamped;
        window.setTimeout(() => {
          isTransitioningRef.current = false;
        }, 120);
      },
    });
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      scroller: container,
      start: 0,
      end: () => Math.max(1, container.scrollHeight - window.innerHeight),
      onUpdate: () => {
        const h = window.innerHeight || 1;
        scrollProgressRef.current = container.scrollTop / h;
      },
    });

    const observer = Observer.create({
      target: window,
      type: 'wheel,touch',
      wheelSpeed: -1,
      tolerance: 18,
      preventDefault: true,
      ignore: 'input, textarea, select',
      onUp: () => {
        if (isModalOpenRef.current) return;
        const now = performance.now();
        if (isTransitioningRef.current || now - lastGestureTimeRef.current < 420) {
          return;
        }
        lastGestureTimeRef.current = now;
        goToPage(activePageRef.current + 1);
      },
      onDown: () => {
        if (isModalOpenRef.current) return;
        const now = performance.now();
        if (isTransitioningRef.current || now - lastGestureTimeRef.current < 420) {
          return;
        }
        lastGestureTimeRef.current = now;
        goToPage(activePageRef.current - 1);
      },
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isModalOpenRef.current) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        if (!isTransitioningRef.current) {
          goToPage(activePageRef.current + 1);
        }
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        if (!isTransitioningRef.current) {
          goToPage(activePageRef.current - 1);
        }
      }
    };

    const handleResize = () => {
      container.scrollTop = activePageRef.current * window.innerHeight;
      scrollProgressRef.current = activePageRef.current;
      ScrollTrigger.refresh();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      trigger.kill();
      observer.kill();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [goToPage]);

  const handleDownloadSpecSheet = useCallback(() => {
    setShowSpecToast(true);
    window.setTimeout(() => {
      setShowSpecToast(false);
    }, 3400);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b0b0c] text-[#f5f2eb]">
      {/* Preloader until project1.mp4 reaches canplaythrough */}
      <Preloader isReady={isVideoReady} progress={loadProgress} />

      {/* Fullscreen interpolated background video + gradient scrims */}
      <VideoScrubber
        scrollProgressRef={scrollProgressRef}
        onLoadProgress={setLoadProgress}
        onCanPlayThrough={() => setIsVideoReady(true)}
      />

      {/* Fixed glassmorphic navigation */}
      <Navbar
        activePage={activePage}
        onSelectPage={goToPage}
        onOpenViewing={() => setIsModalOpen(true)}
      />

      {/* Fixed right-edge vertical progress dots */}
      <ProgressDots activePage={activePage} onSelectPage={goToPage} />

      {/* 7 Full-viewport snap sections */}
      <main
        ref={scrollContainerRef}
        className="no-scrollbar relative z-10 h-screen w-screen overflow-y-auto"
      >
        <div className="flex flex-col">
          {PAGES.map((page, index) => (
            <PageSection
              key={page.id}
              page={page}
              isActive={activePage === index}
              onJumpToPage={goToPage}
              onDownloadSpecSheet={handleDownloadSpecSheet}
            />
          ))}
        </div>
      </main>

      {/* Private Viewing booking modal */}
      <ViewingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Spec sheet mock download toast */}
      <AnimatePresence>
        {showSpecToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            className="glass-surface-strong fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-5 py-2.5 text-xs text-[#f5f2eb] shadow-2xl"
          >
            <Check className="h-4 w-4 text-[#d4a373]" />
            <span>mark2 Architectural Spec Dossier (PDF) prepared.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
