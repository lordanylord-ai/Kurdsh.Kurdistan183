import React from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { AnimatedWeddingRings, FloralDivider } from './GoldOrnament';

interface FooterSectionProps {
  onReplayWelcome: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onReplayWelcome,
}) => {
  const { config, setIsCustomizerOpen } = useWeddingConfig();

  return (
    <footer className="mt-8 border-t border-[#B88A36]/25 bg-gradient-to-b from-[#FAF6EE] to-[#F1E8D8] py-14 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4">
        <AnimatedWeddingRings size="md" />

        <p className="font-display text-3xl sm:text-4xl font-bold gold-text-3d">
          {config.coupleDisplayKu}
        </p>

        <p className="font-display text-lg text-[#7A6B58]">
          {config.coupleDisplayAr}
        </p>

        <FloralDivider className="my-1" />

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-[#5C5144]">
          <span dir="ltr" className="font-editorial font-semibold tabular-nums">
            {config.dateDisplay}
          </span>
          <span aria-hidden="true" className="text-[#B88A36]">
            ·
          </span>
          <span dir="ltr" className="font-editorial font-semibold tabular-nums">
            {config.timeDisplay}
          </span>
          <span aria-hidden="true" className="text-[#B88A36]">
            ·
          </span>
          <span>{config.locationDisplay}</span>
        </div>

        {config.footerCustomNoteKu.trim() && (
          <p className="text-sm text-[#5C5144] max-w-md leading-relaxed">
            {config.footerCustomNoteKu}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplayWelcome}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#5C5144] hover:text-[#1C1712] hover:bg-[#E8DEC8] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{config.footerReplayButtonKu}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCustomizerOpen(true)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#7A591B] hover:text-[#1C1712] hover:bg-[#E8DEC8] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{config.footerCustomizeButtonKu}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
