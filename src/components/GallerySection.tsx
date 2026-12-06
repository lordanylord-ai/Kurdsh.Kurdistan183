import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import {
  AnimatedWeddingRings,
  FloralCornerOrnament,
  FloralDivider,
} from './GoldOrnament';
import { useWeddingConfig } from '../context/WeddingConfigContext';

export const GallerySection: React.FC = () => {
  const { config } = useWeddingConfig();
  const photos = config.galleryPhotos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="gallery" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1712] text-balance mb-3">
            {config.galleryTitleKu}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5144]">
            {config.gallerySubtitleKu}
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {photos.map((photo, index) => {
            const hasFailed = Boolean(failedImages[photo.id]);
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-2xl border border-[#B88A36]/25 bg-[#F3ECE0] text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36] ${photo.spanClass} ${photo.aspectClass} md:aspect-auto md:min-h-[260px]`}
              >
                {!hasFailed ? (
                  <img
                    src={photo.src}
                    alt={photo.titleKu}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F3ECE0] to-[#E6D9BE] text-center">
                    <Sparkles
                      className="w-8 h-8 text-[#9B7424] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xl font-bold text-[#1C1712]">
                      {photo.titleKu}
                    </p>
                  </div>
                )}

                {/* Measured Gradient Scrim for Legible Caption */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <p className="font-display text-xl sm:text-2xl font-bold leading-snug mb-1">
                    {photo.titleKu}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F3E5AB]/90">
                    {photo.subtitleKu}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Editorial Typographic Monogram Card (Slot 5) */}
          {config.showGalleryMonogramCard && (
            <div className="relative overflow-hidden md:col-span-7 rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#191510] via-[#120F0B] to-[#080706] text-[#FAF6EE] p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[260px] shadow-[0_24px_60px_-24px_rgba(28,23,18,0.45)]">
              <div
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/20"
                aria-hidden="true"
              />
              <FloralCornerOrnament position="top-right" tone="dark" />
              <FloralCornerOrnament position="bottom-left" tone="dark" />
              <div className="relative z-10 flex flex-col items-center">
                <AnimatedWeddingRings size="sm" className="mb-4" />
                <p className="font-display text-3xl sm:text-4xl font-bold gold-text-3d-dark mb-2">
                  {config.coupleDisplayKu}
                </p>
                <p className="text-sm sm:text-base text-[#E6D9BE]/85 max-w-md mb-4">
                  {config.galleryCardQuoteKu}
                </p>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D4AF37]">
                  <span dir="ltr" className="font-editorial tabular-nums">
                    {config.dateDisplay}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{config.locationDisplay}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <FloralDivider className="mt-14" />
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.titleKu}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="داخستن"
              className="absolute -top-12 left-0 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full max-h-[75vh] overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0D0B09]">
              <img
                src={activePhoto.src}
                alt={activePhoto.titleKu}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-4 w-full flex items-center justify-between gap-4 text-white px-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + photos.length) % photos.length
                  )
                }
                aria-label="وێنەی پێشوو"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="text-center">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F3E5AB]">
                  {activePhoto.titleKu}
                </p>
                <p className="text-xs sm:text-sm text-white/75">
                  {activePhoto.subtitleKu}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % photos.length)
                }
                aria-label="وێنەی دواتر"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
