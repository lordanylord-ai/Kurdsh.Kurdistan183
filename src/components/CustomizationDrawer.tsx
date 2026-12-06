import React, { useMemo, useState } from 'react';
import {
  BookHeart,
  Check,
  ChevronDown,
  Copy,
  Crosshair,
  Eye,
  ImagePlus,
  Music,
  Palette,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import {
  DEFAULT_WEDDING_CONFIG,
  MusicPresetId,
  THEME_PRESETS,
  ThemePresetId,
  WeddingConfig,
} from '../config/wedding';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { weddingAudio } from '../utils/weddingAudio';

type TabId = 'basics' | 'texts' | 'story' | 'media' | 'theme';

interface TextFieldDescriptor {
  key: keyof WeddingConfig;
  label: string;
  multiline?: boolean;
  dir?: 'rtl' | 'ltr';
}

interface TextGroupDescriptor {
  id: string;
  title: string;
  fields: TextFieldDescriptor[];
}

const TEXT_GROUPS: TextGroupDescriptor[] = [
  {
    id: 'card',
    title: 'کارتی سەرەکی بانگهێشتنامە و سەرەتا',
    fields: [
      { key: 'heroBadgeKu', label: 'ناونیشانی سەرەوەی بووک و زاوا' },
      { key: 'heroSubtitleKu', label: 'دێڕی ژێر بەروار لە بەشی سەرەتا', multiline: true },
      { key: 'bismillah', label: 'دەقی بِسْمِ اللَّهِ' },
      { key: 'invitationIntro', label: 'دێڕی سەرەتا (پێشەکی)' },
      { key: 'invitationBody', label: 'دەقی سەرەکی بانگهێشتنامە', multiline: true },
      { key: 'invitationClosing', label: 'دەقی کۆتایی بانگهێشتنامە', multiline: true },
      { key: 'groomLabelKu', label: 'وشەی «زاوا»' },
      { key: 'brideLabelKu', label: 'وشەی «بووک»' },
      { key: 'dateLabelKu', label: 'وشەی «بەروار»' },
      { key: 'timeLabelKu', label: 'وشەی «کات»' },
      { key: 'locationLabelKu', label: 'وشەی «شوێن»' },
      { key: 'heroMapButtonKu', label: 'دوگمەی یەکەم (نەخشەی هۆڵ)' },
      { key: 'heroRsvpButtonKu', label: 'دوگمەی دووەم (ئامادەبوون)' },
    ],
  },
  {
    id: 'welcome-nav',
    title: 'پەڕەی زەرف (پێشوازی) و مینیوی سەرەوە',
    fields: [
      { key: 'welcomeTitleKu', label: 'دێڕی پێشوازی ژێر مۆرەکە' },
      { key: 'openButtonShortKu', label: 'دەقی دوگمەی سەر زەرف (بیکەوە)' },
      { key: 'openingStatusTextKu', label: 'دەق لە کاتی کرانەوەی زەرفدا' },
      { key: 'openButtonKu', label: 'ناونیشانی درێژی دوگمەی کردنەوە' },
      { key: 'navInvitationLabelKu', label: 'بەستەری مینیو: بانگهێشتنامە' },
      { key: 'navStoryLabelKu', label: 'بەستەری مینیو: چیرۆک' },
      { key: 'navDetailsLabelKu', label: 'بەستەری مینیو: کات و شوێن' },
      { key: 'navGalleryLabelKu', label: 'بەستەری مینیو: گەلەری' },
      { key: 'navRsvpLabelKu', label: 'بەستەری مینیو: پیرۆزبایی' },
      { key: 'musicPlayLabelKu', label: 'دوگمەی مۆسیقا (لێدان)' },
      { key: 'musicPauseLabelKu', label: 'دوگمەی مۆسیقا (وەستاندن)' },
    ],
  },
  {
    id: 'countdown',
    title: 'بەشی ژماردنی پێچەوانە',
    fields: [
      { key: 'countdownTitleKu', label: 'سەردێڕی ژماردنی پێچەوانە' },
      { key: 'countdownReachedKu', label: 'پەیامی کاتی گەیشتنی ڕۆژی ئاهەنگ' },
      { key: 'countdownUnitDaysKu', label: 'یەکەی ڕۆژ' },
      { key: 'countdownUnitHoursKu', label: 'یەکەی کاتژمێر' },
      { key: 'countdownUnitMinutesKu', label: 'یەکەی خولەک' },
      { key: 'countdownUnitSecondsKu', label: 'یەکەی چرکە' },
    ],
  },
  {
    id: 'venue',
    title: 'بەشی زانیاری هۆڵ و نەخشە',
    fields: [
      { key: 'venueSectionTitleKu', label: 'سەردێڕی بەشی شوێن و نەخشە' },
      { key: 'venueSectionSubtitleKu', label: 'ژێرسەردێڕی بەشی نەخشە', multiline: true },
      { key: 'venueCoupleLabelKu', label: 'ناونیشانی سەر ناوی بووک و زاوا' },
      { key: 'venueTimeLabelKu', label: 'ناونیشانی کاتژمێر لە کارتی شوێن' },
      { key: 'venuePinLinkLabelKu', label: 'دەقی بەستەری دیاریکردنی شوێن لەسەر نەخشە' },
      { key: 'venueOpenMapsButtonKu', label: 'دەقی دوگمەی کردنەوە لە Google Maps' },
      { key: 'venueMapDirectionsLabelKu', label: 'دەقی بەستەری ئاراستە لە پەنجەرەی نەخشە' },
    ],
  },
  {
    id: 'gallery',
    title: 'بەشی گەلەری و کارتی یادگاری',
    fields: [
      { key: 'galleryTitleKu', label: 'سەردێڕی گەلەری' },
      { key: 'gallerySubtitleKu', label: 'ژێرسەردێڕی گەلەری', multiline: true },
      { key: 'galleryCardQuoteKu', label: 'دەقی سەر کارتی ڕەشی مۆنۆگرام لە گەلەری', multiline: true },
    ],
  },
  {
    id: 'rsvp',
    title: 'بەشی پەیامی میوانان و فۆڕمی پیرۆزبایی',
    fields: [
      { key: 'guestWelcomeTitle', label: 'سەردێڕی پەیامی میوانان' },
      { key: 'guestWelcomeMessage', label: 'پەیامی تایبەت بۆ میوانان', multiline: true },
      { key: 'rsvpFormTitleKu', label: 'سەردێڕی فۆڕمی ئامادەبوون' },
      { key: 'rsvpFormSubtitleKu', label: 'ژێرسەردێڕی فۆڕم', multiline: true },
      { key: 'rsvpNameLabelKu', label: 'ناونیشانی خانەی ناو' },
      { key: 'rsvpNamePlaceholderKu', label: 'نموونەی ناو لەناو خانەکە' },
      { key: 'rsvpAttendanceLabelKu', label: 'ناونیشانی باری ئامادەبوون' },
      { key: 'rsvpAttendingYesKu', label: 'دوگمەی ئامادە دەبم' },
      { key: 'rsvpAttendingNoKu', label: 'دوگمەی ناتوانم' },
      { key: 'rsvpCountLabelKu', label: 'ناونیشانی ژمارەی میوانەکان' },
      { key: 'rsvpCountUnitKu', label: 'یەکەی ژمارە (کەس)' },
      { key: 'rsvpMessageLabelKu', label: 'ناونیشانی خانەی پەیام' },
      { key: 'rsvpMessagePlaceholderKu', label: 'نموونەی پەیام لەناو خانەکە' },
      { key: 'rsvpSubmitButtonKu', label: 'دەقی دوگمەی ناردنی فۆڕم' },
      { key: 'rsvpSuccessMessageKu', label: 'پەیامی سەرکەوتنی دوای ناردن', multiline: true },
      { key: 'wishesWallTitleKu', label: 'سەردێڕی دیواری پیرۆزباییەکان' },
      { key: 'wishesUnitLabelKu', label: 'وشەی پێوەری ژمارەی پەیامەکان' },
    ],
  },
  {
    id: 'footer',
    title: 'خوارەوەی پەڕە (Footer)',
    fields: [
      { key: 'footerCustomNoteKu', label: 'تێبینی یان ناوی بنەماڵە لە خوارەوەی پەڕە (ئارەزوومەندانە)', multiline: true },
      { key: 'footerReplayButtonKu', label: 'دوگمەی دووبارە بینینی پێشوازی' },
      { key: 'footerCustomizeButtonKu', label: 'دوگمەی دەستکاریکردن لە خوارەوەی پەڕە' },
    ],
  },
];

export const CustomizationDrawer: React.FC = () => {
  const {
    config,
    palette,
    updateConfig,
    resetConfig,
    isCustomizerOpen,
    setIsCustomizerOpen,
    setIsMapPinMode,
    buildShareUrl,
  } = useWeddingConfig();

  const [activeTab, setActiveTab] = useState<TabId>('basics');
  const [openTextGroup, setOpenTextGroup] = useState<string>('card');
  const [textSearch, setTextSearch] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoSubtitle, setNewPhotoSubtitle] = useState('');

  const filteredTextResults = useMemo(() => {
    const q = textSearch.trim().toLowerCase();
    if (!q) return null;
    const matches: { groupTitle: string; field: TextFieldDescriptor }[] = [];
    for (const group of TEXT_GROUPS) {
      for (const field of group.fields) {
        const val = String(config[field.key] ?? '').toLowerCase();
        if (
          field.label.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q) ||
          val.includes(q)
        ) {
          matches.push({ groupTitle: group.title, field });
        }
      }
    }
    return matches;
  }, [textSearch, config]);

  if (!isCustomizerOpen) return null;

  const handleCopyCustomLink = async () => {
    try {
      await navigator.clipboard.writeText(buildShareUrl());
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      const newItem = {
        id: `custom-photo-${Date.now()}`,
        src: result,
        titleKu: newPhotoTitle.trim() || 'وێنەی تایبەت',
        subtitleKu: newPhotoSubtitle.trim() || config.coupleDisplayKu,
        aspectClass: 'aspect-[4/3]',
        spanClass: 'md:col-span-6',
      };
      updateConfig({ galleryPhotos: [...config.galleryPhotos, newItem] });
      setNewPhotoTitle('');
      setNewPhotoSubtitle('');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddPhotoUrl = () => {
    const trimmed = newPhotoUrl.trim();
    if (!trimmed) return;
    const newItem = {
      id: `custom-photo-${Date.now()}`,
      src: trimmed,
      titleKu: newPhotoTitle.trim() || 'وێنەی یادگاری',
      subtitleKu: newPhotoSubtitle.trim() || config.coupleDisplayKu,
      aspectClass: 'aspect-[4/3]',
      spanClass: 'md:col-span-6',
    };
    updateConfig({ galleryPhotos: [...config.galleryPhotos, newItem] });
    setNewPhotoUrl('');
    setNewPhotoTitle('');
    setNewPhotoSubtitle('');
  };

  const handleReplaceGalleryPhotoFile = (
    photoId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateConfig({
          galleryPhotos: config.galleryPhotos.map((p) =>
            p.id === photoId ? { ...p, src: reader.result as string } : p
          ),
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSingleImageUpload = (
    targetKey: 'storyImage' | 'heroImage' | 'envelopeImage',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateConfig({ [targetKey]: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    updateConfig({ musicPreset: 'custom', customAudioUrl: blobUrl });
    weddingAudio.configure('custom', blobUrl);
    e.target.value = '';
  };

  const handleMusicPresetChange = (preset: MusicPresetId) => {
    updateConfig({ musicPreset: preset });
    weddingAudio.configure(preset, config.customAudioUrl);
  };

  const updateMilestone = (
    id: string,
    patch: Partial<{ dateLabel: string; titleKu: string; descriptionKu: string }>
  ) => {
    updateConfig({
      storyMilestones: config.storyMilestones.map((m) =>
        m.id === id ? { ...m, ...patch } : m
      ),
    });
  };

  const addMilestone = () => {
    updateConfig({
      storyMilestones: [
        ...config.storyMilestones,
        {
          id: `m-${Date.now()}`,
          dateLabel: 'یادگاری نوێ',
          titleKu: 'قۆناغێکی نوێی ئەوین',
          descriptionKu: 'وردەکاری ئەم ڕۆژە تایبەتە لێرە بنووسە.',
        },
      ],
    });
  };

  const updateScheduleSlot = (
    id: string,
    patch: Partial<{ timeLabel: string; titleKu: string }>
  ) => {
    updateConfig({
      ceremonySchedule: config.ceremonySchedule.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    });
  };

  const addScheduleSlot = () => {
    updateConfig({
      ceremonySchedule: [
        ...config.ceremonySchedule,
        {
          id: `s-${Date.now()}`,
          timeLabel: '7:30 PM',
          titleKu: 'بڕگەیەکی نوێی ئاهەنگ',
        },
      ],
    });
  };

  const renderTextField = (field: TextFieldDescriptor) => {
    const value = String(config[field.key] ?? '');
    return (
      <div key={String(field.key)}>
        <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
          {field.label}
        </label>
        {field.multiline ? (
          <textarea
            rows={2}
            dir={field.dir || 'rtl'}
            value={value}
            onChange={(e) =>
              updateConfig({ [field.key]: e.target.value } as Partial<WeddingConfig>)
            }
            className="w-full px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
          />
        ) : (
          <input
            type="text"
            dir={field.dir || 'rtl'}
            value={value}
            onChange={(e) =>
              updateConfig({ [field.key]: e.target.value } as Partial<WeddingConfig>)
            }
            className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
          />
        )}
      </div>
    );
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: 'basics',
      label: 'ناو و شوێن',
      icon: <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: 'texts',
      label: 'هەموو دەقەکان',
      icon: <Type className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: 'story',
      label: 'چیرۆک و بەرنامە',
      icon: <BookHeart className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: 'media',
      label: 'وێنە و مۆسیقا',
      icon: <Music className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: 'theme',
      label: 'ڕەنگ و دیزاین',
      icon: <Palette className="w-3.5 h-3.5" aria-hidden="true" />,
    },
  ];

  const colorOverrides: {
    key:
      | 'customPageBg'
      | 'customHeroMid'
      | 'customBlushGlow'
      | 'customAccentGold'
      | 'customAccentDeep'
      | 'customInkPrimary';
    label: string;
    current: string;
  }[] = [
    {
      key: 'customPageBg',
      label: 'ڕەنگی پاشبنەمای پەڕە',
      current: palette.pageBg,
    },
    {
      key: 'customHeroMid',
      label: 'ڕەنگی ئاسمانی سەرەتا',
      current: palette.heroMid,
    },
    {
      key: 'customBlushGlow',
      label: 'ڕەنگی تیشکی پەمەیی/زێڕین',
      current: palette.blushGlow,
    },
    {
      key: 'customAccentGold',
      label: 'ڕەنگی زێڕینی سەرەکی',
      current: palette.accentGold,
    },
    {
      key: 'customAccentDeep',
      label: 'ڕەنگی زێڕینی تۆخ',
      current: palette.accentDeep,
    },
    {
      key: 'customInkPrimary',
      label: 'ڕەنگی سەرەکی نووسین',
      current: palette.inkPrimary,
    },
  ];

  const sectionToggles: {
    key:
      | 'showCountdownSection'
      | 'showStorySection'
      | 'showMapSection'
      | 'showGallerySection'
      | 'showRsvpSection';
    label: string;
  }[] = [
    { key: 'showCountdownSection', label: 'بەشی ژماردنی پێچەوانە' },
    { key: 'showStorySection', label: 'بەشی چیرۆک و بەرنامەی شەو' },
    { key: 'showMapSection', label: 'بەشی نەخشە و شوێنی هۆڵ' },
    { key: 'showGallerySection', label: 'بەشی گەلەری وێنەکان' },
    { key: 'showRsvpSection', label: 'بەشی پەیامی میوانان و پیرۆزبایی' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="دەستکاریکردنی بانگهێشتنامە"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCustomizerOpen(false)}
    >
      <div
        dir="rtl"
        className="w-full max-w-lg h-full bg-[#FAF6EE] border-r border-[#B88A36]/30 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#B88A36]/20 flex items-center justify-between bg-[#F4ECE0]">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C1712]">
              ستۆدیۆی دەستکاریکردن
            </h2>
            <p className="text-xs text-[#635344]">
              دەتوانیت دەستکاری هەموو نووسین و وێنە و ڕەنگ و بەشەکانی پەڕەکە بکەیت
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCustomizerOpen(false)}
            aria-label="داخستن"
            className="w-10 h-10 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/30 flex items-center justify-center text-[#1C1712] hover:bg-[#EFE5D3] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-4 pt-3 pb-2 border-b border-[#B88A36]/15 flex items-center gap-1.5 overflow-x-auto bg-[#FAF6EE]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#1C1712] text-[#F3E5AB]'
                  : 'bg-[#F3ECE0] text-[#5C462B] hover:text-[#1C1712]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-right">
          {activeTab === 'basics' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ناوی زاوا
                  </label>
                  <input
                    type="text"
                    value={config.groom}
                    onChange={(e) => updateConfig({ groom: e.target.value })}
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ناوی بووک
                  </label>
                  <input
                    type="text"
                    value={config.bride}
                    onChange={(e) => updateConfig({ bride: e.target.value })}
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ناوی دووقۆڵی بە کوردی
                  </label>
                  <input
                    type="text"
                    value={config.coupleDisplayKu}
                    onChange={(e) =>
                      updateConfig({ coupleDisplayKu: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ناو بە عەرەبی
                  </label>
                  <input
                    type="text"
                    value={config.coupleDisplayAr}
                    onChange={(e) =>
                      updateConfig({ coupleDisplayAr: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    پیتی مۆری سەر زەرف
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={10}
                    value={config.monogramText}
                    onChange={(e) =>
                      updateConfig({ monogramText: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712] text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ناونیشانی ماڵپەڕ لە وێبگەڕ
                  </label>
                  <input
                    type="text"
                    value={config.siteTitle}
                    onChange={(e) =>
                      updateConfig({ siteTitle: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-xs text-[#1C1712]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    بەرواری ئاهەنگ
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    value={config.eventDate}
                    onChange={(e) =>
                      updateConfig({ eventDate: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    کاتژمێری ئاهەنگ
                  </label>
                  <input
                    type="time"
                    dir="ltr"
                    value={config.eventTime}
                    onChange={(e) =>
                      updateConfig({ eventTime: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    شێوازی پیشاندانی بەروار
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={config.dateDisplay}
                    onChange={(e) =>
                      updateConfig({ dateDisplay: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712] text-center"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    شێوازی پیشاندانی کات
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={config.timeDisplay}
                    onChange={(e) =>
                      updateConfig({ timeDisplay: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712] text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                  ناونیشان و ناوی هۆڵ
                </label>
                <input
                  type="text"
                  value={config.locationDisplay}
                  onChange={(e) =>
                    updateConfig({ locationDisplay: e.target.value })
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                  بەستەری تایبەتی Google Maps (ئارەزوومەندانە)
                </label>
                <input
                  type="url"
                  dir="ltr"
                  placeholder="https://maps.google.com/..."
                  value={config.customGoogleMapsUrl}
                  onChange={(e) =>
                    updateConfig({ customGoogleMapsUrl: e.target.value })
                  }
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-xs text-[#1C1712]"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#B88A36]/25 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#4A3F33]">
                    دیاریکردنی شوێن بە کلیک لەسەر نەخشە
                  </span>
                  {config.customLat !== null && config.customLng !== null && (
                    <span
                      dir="ltr"
                      className="text-[11px] font-medium text-[#7A5919] bg-[#F5EBD6] px-2 py-0.5 rounded-md tabular-nums"
                    >
                      {config.customLat.toFixed(4)}, {config.customLng.toFixed(4)}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMapPinMode(true);
                      setIsCustomizerOpen(false);
                      document
                        .getElementById('event-details')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1C1712] text-[#F3E5AB] text-xs font-semibold cursor-pointer"
                  >
                    <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کردنەوەی نەخشە بۆ دیاریکردنی شوێن</span>
                  </button>

                  {config.customLat !== null && config.customLng !== null && (
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig({
                          customLat: null,
                          customLng: null,
                          customGoogleMapsUrl: '',
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#F3ECE0] text-[#5C462B] text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>لابردن</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Section Visibility Controls */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#B88A36]/25 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A3F33]">
                  <Eye className="w-3.5 h-3.5 text-[#9B7424]" aria-hidden="true" />
                  <span>پیشاندان یان شاردنەوەی بەشەکان</span>
                </div>
                <div className="space-y-1.5">
                  {sectionToggles.map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#FAF6EE] cursor-pointer"
                    >
                      <span className="text-xs text-[#1C1712]">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={config[item.key]}
                        onChange={(e) =>
                          updateConfig({ [item.key]: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#9B7424]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'texts' && (
            <>
              {/* Live Search for Any Text on the Page */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#8E806E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={textSearch}
                  onChange={(e) => setTextSearch(e.target.value)}
                  placeholder="گەڕان لە هەر نووسینێکی پەڕەکەدا..."
                  className="w-full min-h-[42px] pr-9 pl-3 py-2 rounded-xl bg-white border border-[#B88A36]/35 text-sm text-[#1C1712] placeholder:text-[#8E806E] focus:outline-none focus:ring-2 focus:ring-[#B88A36]"
                />
              </div>

              {filteredTextResults ? (
                <div className="space-y-3">
                  {filteredTextResults.length === 0 ? (
                    <p className="text-xs text-[#635344] text-center py-6 bg-white rounded-2xl border border-[#B88A36]/20">
                      هیچ نووسینێک بەو ناوە نەدۆزرایەوە.
                    </p>
                  ) : (
                    filteredTextResults.map((item) => (
                      <div
                        key={String(item.field.key)}
                        className="p-3.5 rounded-2xl bg-white border border-[#B88A36]/20 space-y-1.5"
                      >
                        <p className="text-[11px] font-medium text-[#9B7424]">
                          {item.groupTitle}
                        </p>
                        {renderTextField(item.field)}
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {TEXT_GROUPS.map((group) => {
                    const isOpen = openTextGroup === group.id;
                    return (
                      <div
                        key={group.id}
                        className="rounded-2xl bg-white/90 border border-[#B88A36]/25 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenTextGroup(isOpen ? '' : group.id)
                          }
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-right hover:bg-[#F5EFE2]/60 transition-colors cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-bold text-[#1C1712]">
                            {group.title}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#9B7424] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-2 border-t border-[#B88A36]/15 space-y-3.5 bg-[#FAF6EE]/60">
                            {group.fields.map((field) => renderTextField(field))}
                            {group.id === 'gallery' && (
                              <label className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#B88A36]/20 cursor-pointer">
                                <span className="text-xs font-medium text-[#1C1712]">
                                  پیشاندانی کارتی ڕەشی مۆنۆگرام لە گەلەری
                                </span>
                                <input
                                  type="checkbox"
                                  checked={config.showGalleryMonogramCard}
                                  onChange={(e) =>
                                    updateConfig({
                                      showGalleryMonogramCard: e.target.checked,
                                    })
                                  }
                                  className="w-4 h-4 accent-[#9B7424]"
                                />
                              </label>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'story' && (
            <>
              {/* Story Section Headings */}
              <div className="p-4 rounded-2xl bg-white border border-[#B88A36]/25 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    سەردێڕی بەشی چیرۆک و بەرنامە
                  </label>
                  <input
                    type="text"
                    value={config.storyTitleKu}
                    onChange={(e) =>
                      updateConfig({ storyTitleKu: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/25 text-sm text-[#1C1712]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    ژێرسەردێڕی بەشی چیرۆک
                  </label>
                  <textarea
                    rows={2}
                    value={config.storySubtitleKu}
                    onChange={(e) =>
                      updateConfig({ storySubtitleKu: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/25 text-sm text-[#1C1712]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    سەردێڕی قۆناغەکانی چیرۆک
                  </label>
                  <input
                    type="text"
                    value={config.storyTimelineHeadingKu}
                    onChange={(e) =>
                      updateConfig({ storyTimelineHeadingKu: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/25 text-sm text-[#1C1712]"
                  />
                </div>
              </div>

              {/* Story Milestones CRUD */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1C1712]">
                    قۆناغەکانی چیرۆکی ئەوین ({config.storyMilestones.length})
                  </span>
                  <button
                    type="button"
                    onClick={addMilestone}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1C1712] text-[#F3E5AB] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>قۆناغی نوێ</span>
                  </button>
                </div>

                {config.storyMilestones.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-white border border-[#B88A36]/25 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#9B7424]">
                        قۆناغی {idx + 1}
                      </span>
                      {config.storyMilestones.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig({
                              storyMilestones: config.storyMilestones.filter(
                                (m) => m.id !== item.id
                              ),
                            })
                          }
                          aria-label="سڕینەوەی قۆناغ"
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="بەروار / کات"
                        value={item.dateLabel}
                        onChange={(e) =>
                          updateMilestone(item.id, { dateLabel: e.target.value })
                        }
                        className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-[#1C1712]"
                      />
                      <input
                        type="text"
                        placeholder="سەردێڕ"
                        value={item.titleKu}
                        onChange={(e) =>
                          updateMilestone(item.id, { titleKu: e.target.value })
                        }
                        className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs font-semibold text-[#1C1712]"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="دەقی چیرۆک..."
                      value={item.descriptionKu}
                      onChange={(e) =>
                        updateMilestone(item.id, {
                          descriptionKu: e.target.value,
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-[#1C1712]"
                    />
                  </div>
                ))}
              </div>

              {/* Ceremony Schedule CRUD */}
              <div className="pt-4 border-t border-[#B88A36]/20 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    سەردێڕی بەرنامەی شەو
                  </label>
                  <input
                    type="text"
                    value={config.scheduleHeadingKu}
                    onChange={(e) =>
                      updateConfig({ scheduleHeadingKu: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#B88A36]/25 text-sm text-[#1C1712]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1C1712]">
                    خشتەی کات و بڕگەکانی شەو ({config.ceremonySchedule.length})
                  </span>
                  <button
                    type="button"
                    onClick={addScheduleSlot}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1C1712] text-[#F3E5AB] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>بڕگەی نوێ</span>
                  </button>
                </div>

                {config.ceremonySchedule.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-3 rounded-2xl bg-white border border-[#B88A36]/25 flex items-center gap-2"
                  >
                    <input
                      type="text"
                      dir="ltr"
                      placeholder="4:00 PM"
                      value={slot.timeLabel}
                      onChange={(e) =>
                        updateScheduleSlot(slot.id, { timeLabel: e.target.value })
                      }
                      className="w-24 min-h-[38px] px-2 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-center text-[#1C1712] shrink-0"
                    />
                    <input
                      type="text"
                      placeholder="ناوی بڕگە"
                      value={slot.titleKu}
                      onChange={(e) =>
                        updateScheduleSlot(slot.id, { titleKu: e.target.value })
                      }
                      className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-[#1C1712]"
                    />
                    {config.ceremonySchedule.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateConfig({
                            ceremonySchedule: config.ceremonySchedule.filter(
                              (s) => s.id !== slot.id
                            ),
                          })
                        }
                        aria-label="سڕینەوەی بڕگە"
                        className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-[#4A3F33] mb-1">
                    تێبینی و ڕێنمایی ئاهەنگ
                  </label>
                  <textarea
                    rows={2}
                    value={config.specialNotesKu}
                    onChange={(e) =>
                      updateConfig({ specialNotesKu: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#B88A36]/30 text-sm text-[#1C1712]"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'media' && (
            <>
              {/* Background Music Selection */}
              <div className="space-y-3">
                <span className="block text-xs font-semibold text-[#4A3F33]">
                  ئاوازی مۆسیقای پەڕە
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: 'harp', label: 'هەرپ و پەڕەی زێڕین' },
                      { id: 'piano', label: 'پیانۆی ڕۆمانسی' },
                      { id: 'strings', label: 'ئاوازی کەمانجەی نەرم' },
                      { id: 'custom', label: 'مۆسیقای تایبەتی خۆت' },
                    ] as { id: MusicPresetId; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleMusicPresetChange(item.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                        config.musicPreset === item.id
                          ? 'bg-[#1C1712] text-[#F3E5AB] border-[#1C1712]'
                          : 'bg-white text-[#4A3F33] border-[#B88A36]/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {config.musicPreset === 'custom' && (
                  <div className="p-3.5 rounded-xl bg-white border border-[#B88A36]/25 space-y-2.5">
                    <label className="block text-xs font-medium text-[#4A3F33]">
                      بەستەری MP3 یان هەڵبژاردنی فایل لە مۆبایل/کۆمپیوتەر
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      placeholder="https://.../song.mp3"
                      value={config.customAudioUrl}
                      onChange={(e) => {
                        updateConfig({ customAudioUrl: e.target.value });
                        weddingAudio.configure('custom', e.target.value);
                      }}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/30 text-xs"
                    />
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3ECE0] hover:bg-[#EAE0CE] text-xs font-semibold text-[#1C1712] cursor-pointer">
                      <Music className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>هەڵبژاردنی فایلی دەنگی (MP3)</span>
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleAudioUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Cover Envelope, Hero Swans & Story Portrait Images */}
              <div className="pt-4 border-t border-[#B88A36]/20 space-y-3">
                <span className="block text-xs font-semibold text-[#4A3F33]">
                  وێنە سەرەکییەکان (زەرف، سەرەتا و چیرۆک)
                </span>

                {(
                  [
                    {
                      key: 'envelopeImage',
                      label: 'وێنەی بەرگی زەرف (پێشوازی)',
                      defaultVal: DEFAULT_WEDDING_CONFIG.envelopeImage,
                    },
                    {
                      key: 'heroImage',
                      label: 'وێنەی پاشبنەمای سەرەتا (قوو و گوڵەکان)',
                      defaultVal: DEFAULT_WEDDING_CONFIG.heroImage,
                    },
                    {
                      key: 'storyImage',
                      label: 'وێنەی بووک و زاوا (بەشی چیرۆک)',
                      defaultVal: DEFAULT_WEDDING_CONFIG.storyImage,
                    },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.key}
                    className="p-3 rounded-2xl bg-white border border-[#B88A36]/25 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={config[item.key] || item.defaultVal}
                          alt={item.label}
                          className="w-11 h-11 rounded-lg object-cover border border-[#B88A36]/20 shrink-0"
                        />
                        <span className="text-xs font-semibold text-[#1C1712]">
                          {item.label}
                        </span>
                      </div>
                      {config[item.key] !== item.defaultVal && (
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig({ [item.key]: item.defaultVal })
                          }
                          className="text-[11px] font-medium text-[#9B7424] hover:underline cursor-pointer shrink-0"
                        >
                          گەڕاندنەوە
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="url"
                        dir="ltr"
                        placeholder="بەستەری وێنە (URL)..."
                        value={
                          config[item.key].startsWith('data:')
                            ? ''
                            : config[item.key] === item.defaultVal
                              ? ''
                              : config[item.key]
                        }
                        onChange={(e) =>
                          updateConfig({
                            [item.key]: e.target.value || item.defaultVal,
                          })
                        }
                        className="flex-1 min-w-[140px] min-h-[36px] px-2.5 py-1 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F3ECE0] hover:bg-[#EAE0CE] text-xs font-semibold text-[#1C1712] cursor-pointer shrink-0">
                        <ImagePlus className="w-3.5 h-3.5 text-[#9B7424]" aria-hidden="true" />
                        <span>گۆڕینی وێنە</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleSingleImageUpload(item.key, e)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gallery Photos Full Editor */}
              <div className="pt-4 border-t border-[#B88A36]/20 space-y-3">
                <span className="block text-xs font-semibold text-[#4A3F33]">
                  وێنە و نووسینەکانی گەلەری ({config.galleryPhotos.length})
                </span>

                <div className="p-3.5 rounded-xl bg-white border border-[#B88A36]/25 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="ناونیشانی وێنەی نوێ"
                      value={newPhotoTitle}
                      onChange={(e) => setNewPhotoTitle(e.target.value)}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="ژێرنووس (ئارەزوومەندانە)"
                      value={newPhotoSubtitle}
                      onChange={(e) => setNewPhotoSubtitle(e.target.value)}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      dir="ltr"
                      placeholder="https://.../photo.jpg"
                      value={newPhotoUrl}
                      onChange={(e) => setNewPhotoUrl(e.target.value)}
                      className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddPhotoUrl}
                      className="px-3 py-1.5 rounded-lg bg-[#1C1712] text-[#F3E5AB] text-xs font-semibold cursor-pointer"
                    >
                      زیادکردن
                    </button>
                  </div>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3ECE0] hover:bg-[#EAE0CE] text-xs font-semibold text-[#1C1712] cursor-pointer">
                    <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>یان هەڵبژاردنی وێنە لە مۆبایل/کۆمپیوتەر</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="space-y-2.5">
                  {config.galleryPhotos.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-2xl bg-white border border-[#B88A36]/20 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={p.src}
                            alt={p.titleKu}
                            className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#B88A36]/20"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#1C1712] truncate">
                              {p.titleKu}
                            </p>
                            <p className="text-[11px] text-[#635344] truncate">
                              {p.subtitleKu}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <label
                            title="گۆڕینی وێنە"
                            className="p-2 rounded-lg bg-[#F3ECE0] hover:bg-[#EAE0CE] text-[#1C1712] cursor-pointer"
                          >
                            <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleReplaceGalleryPhotoFile(p.id, e)
                              }
                              className="sr-only"
                            />
                          </label>
                          {config.galleryPhotos.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateConfig({
                                  galleryPhotos: config.galleryPhotos.filter(
                                    (item) => item.id !== p.id
                                  ),
                                })
                              }
                              aria-label="سڕینەوەی وێنە"
                              className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="ناونیشانی وێنە"
                          value={p.titleKu}
                          onChange={(e) =>
                            updateConfig({
                              galleryPhotos: config.galleryPhotos.map((item) =>
                                item.id === p.id
                                  ? { ...item, titleKu: e.target.value }
                                  : item
                              ),
                            })
                          }
                          className="w-full min-h-[36px] px-2.5 py-1 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-[#1C1712]"
                        />
                        <input
                          type="text"
                          placeholder="ژێرنووسی وێنە"
                          value={p.subtitleKu}
                          onChange={(e) =>
                            updateConfig({
                              galleryPhotos: config.galleryPhotos.map((item) =>
                                item.id === p.id
                                  ? { ...item, subtitleKu: e.target.value }
                                  : item
                              ),
                            })
                          }
                          className="w-full min-h-[36px] px-2.5 py-1 rounded-lg bg-[#FAF6EE] border border-[#B88A36]/25 text-xs text-[#1C1712]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'theme' && (
            <>
              <div>
                <span className="block text-xs font-semibold text-[#4A3F33] mb-2.5">
                  هەڵبژاردنی ڕەنگی پەڕە
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map(
                    (presetId) => {
                      const preset = THEME_PRESETS[presetId];
                      const active = config.themePreset === presetId;
                      return (
                        <button
                          key={presetId}
                          type="button"
                          onClick={() => updateConfig({ themePreset: presetId })}
                          className={`p-3.5 rounded-2xl border text-right transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'border-[#9B7424] bg-[#F5EBD6] ring-2 ring-[#C8A24A]/35'
                              : 'border-[#B88A36]/25 bg-white hover:border-[#B88A36]'
                          }`}
                        >
                          <span className="text-xs font-semibold text-[#1C1712]">
                            {preset.nameKu}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span
                              className="w-4 h-4 rounded-full border border-black/10"
                              style={{ backgroundColor: preset.blushGlow }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-black/10"
                              style={{ backgroundColor: preset.accentGold }}
                            />
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Custom Hex Color Pickers */}
              <div className="pt-3 border-t border-[#B88A36]/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4A3F33]">
                    ڕەنگە تایبەتەکان (دەستکاریکردنی ڕەنگەکان بە دڵی خۆت)
                  </span>
                  {(config.customPageBg ||
                    config.customHeroMid ||
                    config.customBlushGlow ||
                    config.customAccentGold ||
                    config.customAccentDeep ||
                    config.customInkPrimary) && (
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig({
                          customPageBg: '',
                          customHeroMid: '',
                          customBlushGlow: '',
                          customAccentGold: '',
                          customAccentDeep: '',
                          customInkPrimary: '',
                        })
                      }
                      className="text-[11px] font-medium text-[#9B7424] hover:underline cursor-pointer"
                    >
                      سڕینەوەی ڕەنگی تایبەت
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {colorOverrides.map((c) => (
                    <label
                      key={c.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-[#B88A36]/25 cursor-pointer"
                    >
                      <span className="text-[11px] font-medium text-[#1C1712]">
                        {c.label}
                      </span>
                      <input
                        type="color"
                        value={c.current}
                        onChange={(e) =>
                          updateConfig({ [c.key]: e.target.value })
                        }
                        className="w-7 h-7 rounded border-0 bg-transparent cursor-pointer shrink-0"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#B88A36]/20">
                <span className="block text-xs font-semibold text-[#4A3F33]">
                  ڕازاندنەوەی جووڵاو
                </span>

                <label className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#B88A36]/25 cursor-pointer">
                  <span className="inline-flex items-center gap-2 text-sm text-[#1C1712]">
                    <Sparkles
                      className="w-4 h-4 text-[#9B7424]"
                      aria-hidden="true"
                    />
                    <span>پەڕەی گوڵی کەوتوو</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={config.showFloatingPetals}
                    onChange={(e) =>
                      updateConfig({ showFloatingPetals: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#9B7424]"
                  />
                </label>

                <label className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-[#B88A36]/25 cursor-pointer">
                  <span className="inline-flex items-center gap-2 text-sm text-[#1C1712]">
                    <Sparkles
                      className="w-4 h-4 text-[#9B7424]"
                      aria-hidden="true"
                    />
                    <span>تیشک و بریسکەی زێڕین لەسەر زەرف</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={config.showGoldenSparkles}
                    onChange={(e) =>
                      updateConfig({ showGoldenSparkles: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#9B7424]"
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#B88A36]/20 bg-[#F4ECE0] flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={resetConfig}
            disabled={
              JSON.stringify(config) === JSON.stringify(DEFAULT_WEDDING_CONFIG)
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6EE] border border-[#B88A36]/30 text-xs font-semibold text-[#5C462B] hover:text-[#1C1712] disabled:opacity-45 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>گەڕاندنەوە</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCustomLink}
            className="gold-foil-button inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#1A1308] cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>لینکی نوێ کۆپیکرا</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>کۆپیکردنی لینکی تایبەتکراو</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
