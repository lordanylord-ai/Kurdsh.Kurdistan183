import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  AnimatedWeddingRings,
  FloralCornerOrnament,
  FloralDivider,
} from './GoldOrnament';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import heroMistySwansImg from '../assets/images/hero_misty_swans_1796588958809.jpg';

interface HeroInvitationSectionProps {
  isOpened?: boolean;
}

export const HeroInvitationSection: React.FC<HeroInvitationSectionProps> = ({
  isOpened = true,
}) => {
  const { config, palette } = useWeddingConfig();

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, idx) => ({
        id: idx,
        left: `${6 + ((idx * 5.8) % 88)}%`,
        delay: `${(idx * 0.48).toFixed(2)}s`,
        duration: `${8.2 + (idx % 5) * 1.9}s`,
        size: 8 + (idx % 3) * 3.5,
        isBlush: idx % 2 === 0,
      })),
    []
  );

  const waterSparkles = useMemo(
    () => [
      { id: 'ws1', left: '34%', bottom: '20%', delay: '0s', size: 6 },
      { id: 'ws2', left: '49%', bottom: '17%', delay: '0.9s', size: 7 },
      { id: 'ws3', left: '63%', bottom: '22%', delay: '1.7s', size: 5 },
      { id: 'ws4', left: '42%', bottom: '12%', delay: '2.4s', size: 6 },
      { id: 'ws5', left: '57%', bottom: '14%', delay: '1.3s', size: 5 },
      { id: 'ws6', left: '26%', bottom: '28%', delay: '2.1s', size: 4 },
      { id: 'ws7', left: '72%', bottom: '27%', delay: '0.5s', size: 4 },
    ],
    []
  );

  return (
    <section
      id="invitation"
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${palette.heroTop} 0%, ${palette.heroMid} 52%, ${palette.pageBg} 100%)`,
      }}
    >
      {/* 1. Full-Viewport Misty Pastel Colonnade & Twin Swans VIP Stage */}
      <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-start text-center overflow-hidden">
        {/* Seamless Ambient Blush-Ivory Sky Surround for Wide Desktop Viewports */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${palette.heroTop} 0%, ${palette.heroMid} 52%, ${palette.blushGlow} 84%, ${palette.pageBg} 100%)`,
          }}
          aria-hidden="true"
        />

        {/* Centered 9:16 Misty Colonnade, Ivory Roses & Mirror-Water Swans Artwork */}
        <div className="pointer-events-none absolute inset-0 flex justify-center">
          <div className="relative w-full sm:max-w-[560px] h-full overflow-hidden">
            <img
              src={config.heroImage || heroMistySwansImg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-bottom"
            />
            {/* Soft blush-gold tint overlay matching chosen theme */}
            <div
              className="absolute inset-0 mix-blend-soft-light opacity-45"
              style={{ backgroundColor: palette.blushGlow }}
            />
            {/* Delicate gold corner filigree framing the upper swan archway */}
            <FloralCornerOrnament position="top-right" tone="light" />
            <FloralCornerOrnament position="top-left" tone="light" />

            {/* Luminous golden water-reflection glints around the swans */}
            {config.showGoldenSparkles &&
              waterSparkles.map((dot) => (
                <span
                  key={dot.id}
                  className="animate-sparkle-twinkle absolute rounded-full bg-[#FFF7D6] shadow-[0_0_12px_3px_rgba(244,205,104,0.85)]"
                  style={{
                    left: dot.left,
                    bottom: dot.bottom,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                    animationDelay: dot.delay,
                  }}
                />
              ))}

            {/* Horizontal feathering on wide desktop screens */}
            <div
              className="hidden sm:block absolute inset-0"
              style={{
                background: `linear-gradient(90deg, ${palette.heroMid} 0%, transparent 14%, transparent 86%, ${palette.heroMid} 100%)`,
              }}
            />
            {/* Seamless bottom water-to-ivory mist dissolve */}
            <div
              className="absolute inset-x-0 bottom-0 h-32"
              style={{
                background: `linear-gradient(180deg, transparent 0%, ${palette.pageBg}BF 60%, ${palette.pageBg} 100%)`,
              }}
            />
          </div>
        </div>

        {/* Falling Blush Pink, Ivory & Champagne Gold Petals */}
        {config.showFloatingPetals && (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            {petals.map((petal) => (
              <span
                key={petal.id}
                className={`animate-petal-fall absolute -top-6 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[15%] rounded-bl-[15%] opacity-0 shadow-sm ${
                  petal.isBlush
                    ? 'bg-gradient-to-br from-[#FFF8F6] via-[#F4C4BE] to-[#E3A09A]/70'
                    : 'bg-gradient-to-br from-[#FFFDF7] via-[#F4DEC0] to-[#D4AF37]/65'
                }`}
                style={{
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${petal.size * 0.72}px`,
                  animationDelay: petal.delay,
                  animationDuration: petal.duration,
                }}
              />
            ))}
          </div>
        )}

        {/* Staggered Royal Calligraphic Monogram, Couple Names & Date in Misty Upper Sky */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={
            isOpened
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 18, scale: 0.97 }
          }
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-md mx-auto flex flex-col items-center px-6 pt-14 sm:pt-18"
        >
          {/* Delicate Calligraphic Monogram Crest */}
          <svg
            viewBox="0 0 180 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-32 sm:w-40 h-auto mb-2 drop-shadow-[0_4px_14px_rgba(120,86,44,0.18)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="monogramGold"
                x1="30"
                y1="10"
                x2="150"
                y2="90"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#7C5E3B" />
                <stop offset="48%" stopColor={palette.accentGold} />
                <stop offset="100%" stopColor="#654B2C" />
              </linearGradient>
            </defs>
            <path
              d="M62 76 C66 30 108 14 118 46 C126 70 86 84 74 62 C64 42 104 20 130 56"
              stroke="url(#monogramGold)"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M84 32 C96 18 118 20 124 34"
              stroke="url(#monogramGold)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="96" cy="18" r="2.6" fill="url(#monogramGold)" />
          </svg>

          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#8E6A22] mb-1.5">
            {config.heroBadgeKu}
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl font-bold tracking-wide leading-[1.25] mb-1 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]"
            style={{ color: palette.inkPrimary }}
          >
            {config.groom} | {config.bride}
          </h1>

          <p
            className="font-display text-base sm:text-lg mb-2"
            style={{ color: palette.accentDeep }}
          >
            {config.coupleDisplayAr}
          </p>

          {/* Gilded Date Rule */}
          <div className="inline-flex items-center gap-3 mb-2.5">
            <span className="h-px w-8 bg-gradient-to-l from-[#B88A36]/75 to-transparent" />
            <p
              dir="ltr"
              className="font-editorial text-lg sm:text-xl font-semibold tracking-[0.2em] tabular-nums"
              style={{ color: palette.inkMuted }}
            >
              {config.dateDisplay.replace(/\//g, ' . ')}
            </p>
            <span className="h-px w-8 bg-gradient-to-r from-[#B88A36]/75 to-transparent" />
          </div>

          <p
            className="text-xs sm:text-sm max-w-xs leading-relaxed"
            style={{ color: palette.inkMuted }}
          >
            {config.heroSubtitleKu}
          </p>
        </motion.div>
      </div>

      {/* 2. Royal VIP Double-Hairline Champagne Gold Invitation Suite beneath Swans */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-2 pb-14 sm:pt-4 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative vip-gold-frame rounded-[30px] px-6 py-10 sm:px-12 sm:py-14 text-center overflow-hidden"
        >
          <FloralCornerOrnament position="top-right" tone="light" />
          <FloralCornerOrnament position="top-left" tone="light" />
          <FloralCornerOrnament position="bottom-right" tone="light" />
          <FloralCornerOrnament position="bottom-left" tone="light" />

          {/* Subtle golden shimmer sweep across the VIP card */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-35"
            aria-hidden="true"
          >
            <div
              className="animate-light-sweep absolute -inset-y-1/2 w-1/3"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 244, 196, 0.55) 50%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10">
            <p
              dir="rtl"
              lang="ar"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed mb-5"
              style={{ color: palette.accentDeep }}
            >
              {config.bismillah}
            </p>

            <FloralDivider className="mb-7" />

            <p
              className="text-base sm:text-lg leading-relaxed mb-2 max-w-xl mx-auto"
              style={{ color: palette.inkMuted }}
            >
              {config.invitationIntro}
            </p>

            <p
              className="text-lg sm:text-xl font-medium leading-relaxed mb-7 max-w-xl mx-auto"
              style={{ color: palette.inkPrimary }}
            >
              {config.invitationBody}
            </p>

            <div className="mb-3 flex justify-center">
              <AnimatedWeddingRings size="md" />
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold gold-text-3d text-balance leading-[1.35] mb-5">
              💍 {config.coupleDisplayKu} 💍
            </h2>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-lg mx-auto mb-8"
              style={{ color: palette.inkMuted }}
            >
              {config.invitationClosing}
            </p>

            {/* Groom & Bride Names Pair */}
            <div className="w-full max-w-md mx-auto grid grid-cols-2 gap-6 py-4 border-y border-[#B88A36]/25 mb-8">
              <div className="flex flex-col items-center">
                <span className="text-xs sm:text-sm text-[#7A6B58] mb-1">
                  {config.groomLabelKu}
                </span>
                <span
                  className="font-display text-2xl sm:text-3xl font-bold"
                  style={{ color: palette.inkPrimary }}
                >
                  {config.groom}
                </span>
              </div>
              <div className="flex flex-col items-center border-r border-[#B88A36]/25 pr-4">
                <span className="text-xs sm:text-sm text-[#7A6B58] mb-1">
                  {config.brideLabelKu}
                </span>
                <span
                  className="font-display text-2xl sm:text-3xl font-bold"
                  style={{ color: palette.inkPrimary }}
                >
                  {config.bride}
                </span>
              </div>
            </div>

            {/* Event Information Summary Strip */}
            <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 pt-2 mb-9">
              <div className="flex flex-col items-center gap-1.5">
                <Calendar className="w-5 h-5 text-[#9B7424]" aria-hidden="true" />
                <span className="text-xs text-[#7A6B58]">
                  {config.dateLabelKu}
                </span>
                <span
                  dir="ltr"
                  className="font-editorial text-xl sm:text-2xl font-semibold tabular-nums"
                  style={{ color: palette.inkPrimary }}
                >
                  {config.dateDisplay}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 sm:border-x sm:border-[#B88A36]/20 sm:px-4">
                <Clock className="w-5 h-5 text-[#9B7424]" aria-hidden="true" />
                <span className="text-xs text-[#7A6B58]">
                  {config.timeLabelKu}
                </span>
                <span
                  dir="ltr"
                  className="font-editorial text-xl sm:text-2xl font-semibold tabular-nums"
                  style={{ color: palette.inkPrimary }}
                >
                  {config.timeDisplay}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <MapPin className="w-5 h-5 text-[#9B7424]" aria-hidden="true" />
                <span className="text-xs text-[#7A6B58]">
                  {config.locationLabelKu}
                </span>
                <span
                  className="text-base sm:text-lg font-semibold"
                  style={{ color: palette.inkPrimary }}
                >
                  {config.locationDisplay}
                </span>
              </div>
            </div>

            {/* Dual VIP Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#event-details"
                className="gold-foil-button inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-xl text-sm sm:text-base font-semibold text-[#1A1308] transition-transform hover:scale-[1.02] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                {config.heroMapButtonKu}
              </a>
              <a
                href="#rsvp"
                className="embossed-button inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-xl text-sm sm:text-base font-semibold text-[#4A3519] transition-transform hover:scale-[1.02] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                {config.heroRsvpButtonKu}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
