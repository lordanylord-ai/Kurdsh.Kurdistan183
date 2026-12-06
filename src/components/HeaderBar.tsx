import React from 'react';
import { Pause, Volume2 } from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';

interface HeaderBarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  isPlaying,
  onToggleMusic,
}) => {
  const { config } = useWeddingConfig();

  return (
    <header className="sticky top-0 z-40 h-14 w-full ivory-glass border-b border-[#B88A36]/20">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#invitation"
          className="font-display text-lg sm:text-xl font-bold gold-text-3d whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36] rounded"
        >
          {config.coupleDisplayAr}
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="گەڕان لە بانگهێشتنامەدا"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3F33]"
        >
          <a
            href="#invitation"
            className="hover:text-[#9B7424] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B88A36]/50"
          >
            {config.navInvitationLabelKu}
          </a>
          {config.showStorySection && (
            <a
              href="#story"
              className="hover:text-[#9B7424] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B88A36]/50"
            >
              {config.navStoryLabelKu}
            </a>
          )}
          {config.showMapSection && (
            <a
              href="#event-details"
              className="hover:text-[#9B7424] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B88A36]/50"
            >
              {config.navDetailsLabelKu}
            </a>
          )}
          {config.showGallerySection && (
            <a
              href="#gallery"
              className="hover:text-[#9B7424] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B88A36]/50"
            >
              {config.navGalleryLabelKu}
            </a>
          )}
          {config.showRsvpSection && (
            <a
              href="#rsvp"
              className="hover:text-[#9B7424] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B88A36]/50"
            >
              {config.navRsvpLabelKu}
            </a>
          )}
        </nav>

        {/* Zone 3: Single Primary Audio Action */}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'وەستاندنی مۆسیقا' : 'لێدانی مۆسیقا'}
          className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36] ${
            isPlaying
              ? 'bg-[#1C1712] text-[#F3E5AB] border border-[#B88A36]/50 hover:bg-[#2A231B]'
              : 'bg-[#F3ECE0] text-[#1C1712] border border-[#B88A36]/35 hover:border-[#B88A36]'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {isPlaying ? config.musicPauseLabelKu : config.musicPlayLabelKu}
          </span>
        </button>
      </div>
    </header>
  );
};
