import React, { useEffect, useState } from 'react';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { FloralDivider } from './GoldOrnament';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, reached: false };
}

export const CountdownSection: React.FC = () => {
  const { config } = useWeddingConfig();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(config.targetIsoDate)
  );

  useEffect(() => {
    setTimeLeft(computeTimeLeft(config.targetIsoDate));
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(config.targetIsoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [config.targetIsoDate]);

  const units = [
    { label: config.countdownUnitDaysKu, value: timeLeft.days },
    { label: config.countdownUnitHoursKu, value: timeLeft.hours },
    { label: config.countdownUnitMinutesKu, value: timeLeft.minutes },
    { label: config.countdownUnitSecondsKu, value: timeLeft.seconds },
  ];

  return (
    <section
      aria-label="ژماردنی پێچەوانە"
      className="py-12 sm:py-16 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1712] text-balance mb-2">
          {config.countdownTitleKu}
        </h2>
        <p className="text-sm sm:text-base text-[#5C5144] mb-8">
          <span dir="ltr" className="font-editorial font-semibold tabular-nums">
            {config.dateDisplay}
          </span>
          <span className="mx-2 text-[#B88A36]" aria-hidden="true">
            ·
          </span>
          <span dir="ltr" className="font-editorial font-semibold tabular-nums">
            {config.timeDisplay}
          </span>
        </p>

        {/* Live Countdown Tiles */}
        {timeLeft.reached ? (
          <div className="ivory-glass rounded-2xl p-8 max-w-xl mx-auto mb-4">
            <p className="font-display text-2xl sm:text-3xl font-bold gold-text-3d">
              {config.countdownReachedKu}
            </p>
          </div>
        ) : (
          <div
            dir="ltr"
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-3xl mx-auto mb-4"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative ivory-glass rounded-2xl py-6 px-4 flex flex-col items-center justify-center"
              >
                <div
                  className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#B88A36]/14"
                  aria-hidden="true"
                />
                <span className="font-editorial text-4xl sm:text-5xl font-bold gold-text-3d tabular-nums leading-none mb-2">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span
                  dir="rtl"
                  className="text-sm sm:text-base font-medium text-[#4A3F33]"
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <FloralDivider className="mt-12" />
      </div>
    </section>
  );
};
