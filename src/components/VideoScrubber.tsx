import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { PAGES } from '../data/pages';

interface VideoScrubberProps {
  scrollProgressRef: MutableRefObject<number>;
  onLoadProgress: (percent: number) => void;
  onCanPlayThrough: () => void;
}

function getInterpolatedTargetTime(progress: number, duration: number): number {
  const maxIndex = PAGES.length - 1;
  const clamped = Math.max(0, Math.min(maxIndex, progress));
  const lowerIdx = Math.floor(clamped);
  const upperIdx = Math.min(maxIndex, Math.ceil(clamped));
  const fraction = clamped - lowerIdx;

  const startTime = PAGES[lowerIdx].targetTime;
  const endTime = PAGES[upperIdx].targetTime;
  const rawTarget = startTime + (endTime - startTime) * fraction;

  const safeDuration = Number.isFinite(duration) && duration > 0.2 ? duration : 40.2;
  return Math.max(0, Math.min(safeDuration - 0.05, rawTarget));
}

export function VideoScrubber({
  scrollProgressRef,
  onLoadProgress,
  onCanPlayThrough,
}: VideoScrubberProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const virtualTimeRef = useRef<number>(PAGES[0].targetTime);
  const hasSignaledReadyRef = useRef(false);
  const lastSeekWallTimeRef = useRef<number>(0);
  const [isVideoFrameReady, setIsVideoFrameReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const signalReady = () => {
      if (hasSignaledReadyRef.current) return;
      hasSignaledReadyRef.current = true;
      onLoadProgress(100);
      onCanPlayThrough();
    };

    const handleLoadedMetadata = () => {
      const initial = getInterpolatedTargetTime(
        scrollProgressRef.current,
        video.duration
      );
      virtualTimeRef.current = initial;
      try {
        video.currentTime = initial;
      } catch {
        // Ignore seek errors before buffer is ready
      }
      onLoadProgress(45);
    };

    const handleProgress = () => {
      if (video.buffered.length > 0 && video.duration > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        const pct = Math.min(98, Math.round((bufferedEnd / video.duration) * 100));
        onLoadProgress(Math.max(25, pct));
      }
    };

    const handleCanPlayThrough = () => {
      setIsVideoFrameReady(true);
      signalReady();
    };

    const handleLoadedData = () => {
      onLoadProgress(75);
      if (video.readyState >= 2) {
        setIsVideoFrameReady(true);
      }
      if (video.readyState >= 3) {
        signalReady();
      }
    };

    const handleSeeked = () => {
      if (video.readyState >= 2) {
        setIsVideoFrameReady(true);
      }
    };

    // Unlock video frame decoding on first touch/pointer gesture for iOS/Android
    let unlocked = false;
    const unlockMobileVideo = () => {
      if (unlocked) return;
      unlocked = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            video.pause();
          })
          .catch(() => {
            // Safe to ignore if autoplay/unlock is restricted
          });
      }
    };

    window.addEventListener('pointerdown', unlockMobileVideo, { passive: true });
    window.addEventListener('touchstart', unlockMobileVideo, { passive: true });

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('progress', handleProgress);
    video.addEventListener('canplaythrough', handleCanPlayThrough);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 2) {
      setIsVideoFrameReady(true);
    }
    if (video.readyState >= 4) {
      signalReady();
    }

    // Reveal the experience promptly with the crisp architectural poster while MP4 buffers
    const fallbackTimer = window.setTimeout(() => {
      signalReady();
    }, 1600);

    let rafId = 0;
    const tick = (now: number) => {
      if (video.readyState >= 2 && Number.isFinite(video.duration)) {
        const desired = getInterpolatedTargetTime(
          scrollProgressRef.current,
          video.duration
        );
        const delta = desired - virtualTimeRef.current;

        // Lerp smoothly; converge faster on multi-page jumps to avoid long decode tails
        if (Math.abs(delta) > 0.005) {
          const factor = Math.abs(delta) > 6 ? 0.24 : 0.16;
          virtualTimeRef.current += delta * factor;
        } else {
          virtualTimeRef.current = desired;
        }

        // Cap video.currentTime seeks to ~30fps (32ms) matching native frame rate
        const timeDiff = Math.abs(video.currentTime - virtualTimeRef.current);
        if (
          timeDiff >= 0.03 &&
          !video.seeking &&
          now - lastSeekWallTimeRef.current >= 32
        ) {
          lastSeekWallTimeRef.current = now;
          video.currentTime = virtualTimeRef.current;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('pointerdown', unlockMobileVideo);
      window.removeEventListener('touchstart', unlockMobileVideo);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('progress', handleProgress);
      video.removeEventListener('canplaythrough', handleCanPlayThrough);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [onCanPlayThrough, onLoadProgress, scrollProgressRef]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0b0b0c]">
      {/* Instant lightweight architectural poster while MP4 buffers */}
      <img
        src="./images/poster.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-screen w-screen object-cover"
      />

      <video
        ref={videoRef}
        src="./videos/project1.mp4"
        poster="./images/poster.jpg"
        muted
        playsInline
        preload="auto"
        className={`relative h-screen w-screen transform-gpu will-change-transform object-cover transition-opacity duration-500 ${
          isVideoFrameReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Top edge dark gradient scrim for fixed glassmorphic navbar */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11, 11, 12, 0.72) 0%, rgba(11, 11, 12, 0.25) 18%, transparent 38%)',
        }}
      />

      {/* Bottom-left & left-mid radial gradient scrim for editorial legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 82% at 14% 74%, rgba(11, 11, 12, 0.84) 0%, rgba(11, 11, 12, 0.46) 50%, transparent 84%)',
        }}
      />

      {/* Subtle ambient edge vignette for right-aligned and centered frames */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, rgba(11, 11, 12, 0.48) 100%)',
        }}
      />
    </div>
  );
}
