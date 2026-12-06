import React, { useEffect, useState } from 'react';
import { Clock, Heart, Sparkles } from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import {
  AnimatedWeddingRings,
  FloralCornerOrnament,
  FloralDivider,
} from './GoldOrnament';

export const WeddingStorySection: React.FC = () => {
  const { config } = useWeddingConfig();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [config.storyImage]);

  return (
    <section id="story" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1712] text-balance mb-3">
            {config.storyTitleKu}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5144]">
            {config.storySubtitleKu}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bride & Groom Editorial Illustration Card */}
          <div className="lg:col-span-5 ivory-glass rounded-3xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] lg:h-full lg:min-h-[420px] bg-[#F3ECE0] border border-[#B88A36]/25">
              {!imgFailed && config.storyImage ? (
                <img
                  src={config.storyImage}
                  alt={`وێنەی بووک و زاوا: ${config.coupleDisplayKu}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#FAF5EE] to-[#EFE4D2]">
                  <AnimatedWeddingRings size="lg" className="mb-4" />
                  <p className="font-display text-3xl font-bold gold-text-3d">
                    {config.coupleDisplayKu}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white text-center">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#F8E7B4] mb-1">
                  {config.coupleDisplayKu}
                </p>
                <p className="text-xs sm:text-sm text-white/85">
                  {config.dateDisplay} · {config.locationDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Love Story Milestones & Ceremony Program Notes */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Romantic Story Timeline */}
            <div className="relative ivory-glass rounded-3xl p-6 sm:p-8 flex-1">
              <FloralCornerOrnament position="top-left" tone="light" />
              <div className="flex items-center gap-2.5 mb-6">
                <Heart className="w-5 h-5 text-[#9B7424]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#1C1712]">
                  {config.storyTimelineHeadingKu}
                </h3>
              </div>

              <div className="space-y-5">
                {config.storyMilestones.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`pb-5 ${
                      idx < config.storyMilestones.length - 1
                        ? 'border-b border-[#B88A36]/20'
                        : 'pb-0'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="font-display text-xl font-bold text-[#2C2115]">
                        {item.titleKu}
                      </h4>
                      <span className="text-xs font-semibold text-[#9B7424] tabular-nums">
                        {item.dateLabel}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#5C5144] leading-relaxed">
                      {item.descriptionKu}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ceremony Schedule & Special Notes */}
            <div className="ivory-glass rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Sparkles className="w-5 h-5 text-[#9B7424]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#1C1712]">
                  {config.scheduleHeadingKu}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                {config.ceremonySchedule.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-2xl bg-[#FAF6EE]/90 border border-[#B88A36]/22 p-4 text-center"
                  >
                    <div className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#9B7424] mb-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span dir="ltr" className="font-editorial tabular-nums">
                        {slot.timeLabel}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#1C1712] leading-snug">
                      {slot.titleKu}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#5C5144] leading-relaxed border-t border-[#B88A36]/20 pt-4">
                {config.specialNotesKu}
              </p>
            </div>
          </div>
        </div>

        <FloralDivider className="mt-14" />
      </div>
    </section>
  );
};
