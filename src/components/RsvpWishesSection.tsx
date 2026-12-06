import React, { useEffect, useState } from 'react';
import { Check, Heart, Send } from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';

interface GuestWish {
  id: string;
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'ahmed_sara_wedding_wishes_v1';

const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'wish-1',
    guestName: 'هەڵۆ کەریم و خێزان',
    attending: 'yes',
    guestCount: 3,
    message:
      'پیرۆزبایی گەرمتان لێ دەکەین ئەحمەد و ساڕەی خۆشەویست، هیوای ژیانێکی پڕ لە خۆشی و ئاسوودەییتان بۆ دەخوازین.',
    createdAt: '2026-12-05',
  },
  {
    id: 'wish-2',
    guestName: 'ئاڤان سۆرانی',
    attending: 'yes',
    guestCount: 2,
    message:
      'خوا بەرەکەت بخاتە نێوانتان و تەمەنێکی درێژ و بەختەوەرتان پێ ببەخشێت. بە دڵنیاییەوە ئامادە دەبین.',
    createdAt: '2026-12-06',
  },
];

export const RsvpWishesSection: React.FC = () => {
  const { config } = useWeddingConfig();
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_WISHES;
  });

  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage write errors
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('تکایە ناوی بەڕێزت بە تەواوی بنووسە.');
      return;
    }

    const newWish: GuestWish = {
      id: `wish-${Date.now()}`,
      guestName: trimmedName,
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      message:
        trimmedMessage ||
        (attending === 'yes'
          ? 'بە خۆشحاڵییەوە لە ڕۆژی ئاهەنگەکەدا ئامادە دەبم. پیرۆز بێت!'
          : 'پیرۆز بێت و هیوای بەختەوەریتان بۆ دەخوازم.'),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setWishes((prev) => [newWish, ...prev]);
    setGuestName('');
    setMessage('');
    setGuestCount(1);
    setErrorMsg(null);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="rsvp" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Guest Welcome Message Banner */}
        <div className="ivory-glass rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <Heart
            className="w-7 h-7 text-[#9B7424] mx-auto mb-4"
            aria-hidden="true"
          />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1712] mb-4">
            {config.guestWelcomeTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#4A3F33] leading-relaxed max-w-2xl mx-auto">
            {config.guestWelcomeMessage}
          </p>
        </div>

        {/* RSVP Form + Wishes Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className="lg:col-span-5 ivory-glass rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#1C1712] mb-2">
              {config.rsvpFormTitleKu}
            </h3>
            <p className="text-sm text-[#5C5144] mb-6">
              {config.rsvpFormSubtitleKu}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-sm font-medium text-[#1C1712] mb-1.5"
                >
                  {config.rsvpNameLabelKu}
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={config.rsvpNamePlaceholderKu}
                  required
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/30 text-[#1C1712] placeholder:text-[#8E806E] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
                />
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1C1712] mb-2">
                  {config.rsvpAttendanceLabelKu}
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#EFE7D8] border border-[#B88A36]/20">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      attending === 'yes'
                        ? 'bg-[#1C1712] text-[#F3E5AB] shadow-sm'
                        : 'text-[#4A3F33] hover:text-[#1C1712]'
                    }`}
                  >
                    {config.rsvpAttendingYesKu}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      attending === 'no'
                        ? 'bg-[#1C1712] text-[#F3E5AB] shadow-sm'
                        : 'text-[#4A3F33] hover:text-[#1C1712]'
                    }`}
                  >
                    {config.rsvpAttendingNoKu}
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <div>
                  <label
                    htmlFor="guest-count"
                    className="block text-sm font-medium text-[#1C1712] mb-1.5"
                  >
                    {config.rsvpCountLabelKu}
                  </label>
                  <select
                    id="guest-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/30 text-[#1C1712] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {config.rsvpCountUnitKu}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="guest-message"
                  className="block text-sm font-medium text-[#1C1712] mb-1.5"
                >
                  {config.rsvpMessageLabelKu}
                </label>
                <textarea
                  id="guest-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={config.rsvpMessagePlaceholderKu}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/30 text-[#1C1712] placeholder:text-[#8E806E] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm text-red-700 font-medium">
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#E8F3E8] border border-emerald-700/20 text-emerald-900 text-sm font-medium"
                >
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{config.rsvpSuccessMessageKu}</span>
                </div>
              )}

              <button
                type="submit"
                className="gold-foil-button w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[#1A1308] font-semibold text-sm sm:text-base cursor-pointer transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{config.rsvpSubmitButtonKu}</span>
              </button>
            </form>
          </div>

          {/* Wishes Wall Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-baseline justify-between px-1">
              <h3 className="font-display text-2xl font-bold text-[#1C1712]">
                {config.wishesWallTitleKu}
              </h3>
              <span className="text-xs sm:text-sm text-[#6C5D4B] tabular-nums">
                {wishes.length} {config.wishesUnitLabelKu}
              </span>
            </div>

            <div className="space-y-4 max-h-[540px] overflow-y-auto pl-1">
              {wishes.map((wish) => (
                <article
                  key={wish.id}
                  className="ivory-glass rounded-2xl p-5 sm:p-6 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <h4 className="font-semibold text-base text-[#1C1712]">
                      {wish.guestName}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-[#6C5D4B]">
                      <span>
                        {wish.attending === 'yes'
                          ? `ئامادە دەبێت · ${wish.guestCount} ${config.rsvpCountUnitKu}`
                          : 'پیرۆزبایی ناردووە'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="tabular-nums">
                        {wish.createdAt}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A3F33] leading-relaxed">
                    {wish.message}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
