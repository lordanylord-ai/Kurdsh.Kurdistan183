/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Music, Pause } from 'lucide-react';
import {
  WeddingConfigProvider,
  useWeddingConfig,
} from './context/WeddingConfigContext';
import { WelcomeCurtain } from './components/WelcomeCurtain';
import { HeaderBar } from './components/HeaderBar';
import { HeroInvitationSection } from './components/HeroInvitationSection';
import { CountdownSection } from './components/CountdownSection';
import { WeddingStorySection } from './components/WeddingStorySection';
import { VenueMapSection } from './components/VenueMapSection';
import { GallerySection } from './components/GallerySection';
import { RsvpWishesSection } from './components/RsvpWishesSection';
import { FooterSection } from './components/FooterSection';
import { CustomizationDrawer } from './components/CustomizationDrawer';
import { weddingAudio } from './utils/weddingAudio';

function AppContent() {
  const { config, palette, isCustomizerOpen } = useWeddingConfig();

  const [showCurtain, setShowCurtain] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [showHeader, setShowHeader] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const scrollPosRef = useRef(0);
  const autoScrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    weddingAudio.configure(config.musicPreset, config.customAudioUrl);
  }, [config.musicPreset, config.customAudioUrl]);

  useEffect(() => {
    if (isCustomizerOpen) {
      setIsAutoScrolling(false);
    }
  }, [isCustomizerOpen]);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    const handleScrollHeader = () => {
      setShowHeader(window.scrollY > window.innerHeight * 0.65);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    window.addEventListener('scroll', handleScrollHeader, { passive: true });
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
      window.removeEventListener('scroll', handleScrollHeader);
      weddingAudio.pause();
      if (autoScrollTimerRef.current !== null) {
        window.clearTimeout(autoScrollTimerRef.current);
      }
    };
  }, []);

  // Smooth automatic downward scrolling driven on document.scrollingElement
  useEffect(() => {
    if (!isOpened || !isAutoScrolling || isCustomizerOpen) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setIsAutoScrolling(false);
      return;
    }

    const scrollEl =
      document.scrollingElement || document.documentElement || document.body;

    scrollPosRef.current = scrollEl.scrollTop || window.scrollY || 0;
    let rafId = 0;
    let lastTime = performance.now();
    const pixelsPerSecond = 48;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const maxScroll = Math.max(
        0,
        scrollEl.scrollHeight - window.innerHeight
      );

      if (maxScroll > 0 && scrollPosRef.current < maxScroll - 1) {
        scrollPosRef.current = Math.min(
          maxScroll,
          scrollPosRef.current + pixelsPerSecond * dt
        );
        scrollEl.scrollTop = scrollPosRef.current;
        rafId = requestAnimationFrame(step);
      } else {
        setIsAutoScrolling(false);
      }
    };

    rafId = requestAnimationFrame(step);

    const stopAutoScroll = () => {
      setIsAutoScrolling(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(
          e.key
        )
      ) {
        stopAutoScroll();
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      ) {
        stopAutoScroll();
      }
    };

    window.addEventListener('wheel', stopAutoScroll, { passive: true });
    window.addEventListener('touchmove', stopAutoScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', stopAutoScroll);
    document.addEventListener('focusin', handleFocusIn);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', stopAutoScroll);
      window.removeEventListener('touchmove', stopAutoScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', stopAutoScroll);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [isOpened, isAutoScrolling, isCustomizerOpen]);

  const handleStartOpening = useCallback(async () => {
    const scrollEl =
      document.scrollingElement || document.documentElement || document.body;
    scrollEl.scrollTop = 0;
    setIsOpening(true);
    weddingAudio.playOpenChime();
    const started = await weddingAudio.start();
    setIsMusicPlaying(started);
  }, []);

  const handleOpenComplete = useCallback(() => {
    setShowCurtain(false);
    setIsOpening(false);
    setIsOpened(true);

    if (autoScrollTimerRef.current !== null) {
      window.clearTimeout(autoScrollTimerRef.current);
    }
    autoScrollTimerRef.current = window.setTimeout(() => {
      setIsAutoScrolling(true);
    }, 220);
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (isMusicPlaying) {
      weddingAudio.pause();
      setIsMusicPlaying(false);
    } else {
      const started = await weddingAudio.start();
      setIsMusicPlaying(started);
    }
  }, [isMusicPlaying]);

  const handleToggleAutoScroll = useCallback(() => {
    const scrollEl =
      document.scrollingElement || document.documentElement || document.body;
    setIsAutoScrolling((prev) => {
      if (!prev) {
        const maxScroll = Math.max(
          0,
          scrollEl.scrollHeight - window.innerHeight
        );
        if (scrollEl.scrollTop >= maxScroll - 6) {
          scrollEl.scrollTop = 0;
        }
      }
      return !prev;
    });
  }, []);

  const handleReplayWelcome = useCallback(() => {
    if (autoScrollTimerRef.current !== null) {
      window.clearTimeout(autoScrollTimerRef.current);
    }
    const scrollEl =
      document.scrollingElement || document.documentElement || document.body;
    scrollEl.scrollTop = 0;
    setIsAutoScrolling(false);
    weddingAudio.pause();
    setIsMusicPlaying(false);
    setIsOpened(false);
    setIsOpening(false);
    setShowHeader(false);
    setShowCurtain(true);
  }, []);

  return (
    <div
      dir="rtl"
      lang="ckb"
      className="min-h-[100dvh] w-full transition-colors duration-300"
      style={{ backgroundColor: palette.pageBg, color: palette.inkPrimary }}
    >
      {mapsQuotaExceeded && (
        <div
          dir="ltr"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Main Invitation Content (mounted so scrollHeight is immediately measurable) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen relative transition-colors duration-300"
        style={{ backgroundColor: palette.pageBg, color: palette.inkPrimary }}
      >
        {showHeader && (
          <div className="fixed top-0 inset-x-0 z-40">
            <HeaderBar
              isPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
            />
          </div>
        )}

        <main className="relative z-10">
          <HeroInvitationSection isOpened={isOpened} />
          {config.showCountdownSection && <CountdownSection />}
          {config.showStorySection && <WeddingStorySection />}
          {config.showMapSection && <VenueMapSection />}
          {config.showGallerySection && <GallerySection />}
          {config.showRsvpSection && <RsvpWishesSection />}
        </main>

        <FooterSection onReplayWelcome={handleReplayWelcome} />

        {/* Circular Bottom Corner Controls */}
        {(isOpening || !showCurtain) && (
          <>
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-pressed={isMusicPlaying}
              aria-label={isMusicPlaying ? 'وەستاندنی مۆسیقا' : 'لێدانی مۆسیقا'}
              className={`fixed bottom-5 left-5 z-30 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36] ${
                isMusicPlaying
                  ? 'bg-[#1C1712] text-[#F3E5AB] border border-[#D4AF37]/60'
                  : 'ivory-glass text-[#1C1712]'
              }`}
            >
              {isMusicPlaying ? (
                <Pause className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Music className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleAutoScroll}
              aria-pressed={isAutoScrolling}
              aria-label={
                isAutoScrolling
                  ? 'وەستاندنی گەڕانی خۆکار'
                  : 'دەستپێکردنی گەڕانی خۆکار'
              }
              className={`fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36] ${
                isAutoScrolling
                  ? 'bg-[#1C1712] text-[#F3E5AB] border border-[#D4AF37]/60'
                  : 'ivory-glass text-[#1C1712]'
              }`}
            >
              {isAutoScrolling ? (
                <Pause className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ArrowDown className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </>
        )}
      </motion.div>

      {/* Luxury Embossed Floral Envelope Curtain */}
      <AnimatePresence>
        {showCurtain && (
          <WelcomeCurtain
            onStartOpening={handleStartOpening}
            onOpenComplete={handleOpenComplete}
          />
        )}
      </AnimatePresence>

      {/* Owner Live Customization Studio Drawer */}
      <CustomizationDrawer />
    </div>
  );
}

export default function App() {
  return (
    <WeddingConfigProvider>
      <AppContent />
    </WeddingConfigProvider>
  );
}
