import ringsImg from '../assets/images/wedding_rings_editorial_1796581437694.jpg';
import floralArchImg from '../assets/images/wedding_floral_arch_1796581437450.jpg';
import banquetHallImg from '../assets/images/wedding_banquet_hall_1796581437690.jpg';
import coupleTwilightImg from '../assets/images/wedding_couple_silhouette_1796581438900.jpg';
import heroMistySwansImg from '../assets/images/hero_misty_swans_1796588958809.jpg';
import envelopePearlImg from '../assets/images/envelope_fullbleed_pearl_1796588958047.jpg';

export interface GalleryPhoto {
  id: string;
  src: string;
  titleKu: string;
  subtitleKu: string;
  aspectClass: string;
  spanClass: string;
}

export interface StoryMilestone {
  id: string;
  dateLabel: string;
  titleKu: string;
  descriptionKu: string;
}

export interface CeremonyScheduleItem {
  id: string;
  timeLabel: string;
  titleKu: string;
}

export type ThemePresetId =
  | 'blush-ivory'
  | 'pearl-rose'
  | 'royal-champagne'
  | 'velvet-gold';

export type MusicPresetId = 'harp' | 'piano' | 'strings' | 'custom';

export interface ThemePalette {
  id: ThemePresetId;
  nameKu: string;
  pageBg: string;
  heroTop: string;
  heroMid: string;
  blushGlow: string;
  surfaceBg: string;
  accentGold: string;
  accentDeep: string;
  inkPrimary: string;
  inkMuted: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePalette> = {
  'blush-ivory': {
    id: 'blush-ivory',
    nameKu: 'پەمەیی کاڵ و عاجی و زێڕین',
    pageBg: '#FAF5EE',
    heroTop: '#FDF7F3',
    heroMid: '#F8E6DF',
    blushGlow: '#F2C9BE',
    surfaceBg: 'rgba(255, 251, 246, 0.86)',
    accentGold: '#C8A24A',
    accentDeep: '#9B7424',
    inkPrimary: '#241B14',
    inkMuted: '#635344',
  },
  'pearl-rose': {
    id: 'pearl-rose',
    nameKu: 'مرواری و گوڵی ڕۆز',
    pageBg: '#FDF6F5',
    heroTop: '#FFF9F8',
    heroMid: '#F6E0DF',
    blushGlow: '#EABCB9',
    surfaceBg: 'rgba(255, 250, 250, 0.88)',
    accentGold: '#C49556',
    accentDeep: '#956634',
    inkPrimary: '#281B1D',
    inkMuted: '#695356',
  },
  'royal-champagne': {
    id: 'royal-champagne',
    nameKu: 'شامپاینی شاهانە و سپی',
    pageBg: '#FAF6EE',
    heroTop: '#FFFDF8',
    heroMid: '#F5E8D3',
    blushGlow: '#E9CFA3',
    surfaceBg: 'rgba(255, 252, 245, 0.86)',
    accentGold: '#D4AF37',
    accentDeep: '#8E671C',
    inkPrimary: '#1C1712',
    inkMuted: '#5C5144',
  },
  'velvet-gold': {
    id: 'velvet-gold',
    nameKu: 'ئەنتیک و برۆنزی گەرم',
    pageBg: '#F6F0E6',
    heroTop: '#FBF7F0',
    heroMid: '#ECDEC8',
    blushGlow: '#DFC59E',
    surfaceBg: 'rgba(252, 247, 238, 0.88)',
    accentGold: '#B8893A',
    accentDeep: '#7D581D',
    inkPrimary: '#1F1811',
    inkMuted: '#5E5040',
  },
};

export interface WeddingConfig {
  // Basics & Couple Identity
  siteTitle: string;
  groom: string;
  bride: string;
  coupleDisplayAr: string;
  coupleDisplayKu: string;
  monogramText: string;

  // Welcome Curtain & Header
  envelopeImage: string;
  welcomeTitleKu: string;
  openButtonKu: string;
  openButtonShortKu: string;
  openingStatusTextKu: string;
  navInvitationLabelKu: string;
  navStoryLabelKu: string;
  navDetailsLabelKu: string;
  navGalleryLabelKu: string;
  navRsvpLabelKu: string;
  musicPlayLabelKu: string;
  musicPauseLabelKu: string;

  // Hero & Main VIP Invitation Card
  heroImage: string;
  heroBadgeKu: string;
  heroSubtitleKu: string;
  bismillah: string;
  invitationIntro: string;
  invitationBody: string;
  invitationClosing: string;
  groomLabelKu: string;
  brideLabelKu: string;
  dateLabelKu: string;
  timeLabelKu: string;
  locationLabelKu: string;
  heroMapButtonKu: string;
  heroRsvpButtonKu: string;

  // Date, Time & Venue
  eventDate: string; // YYYY-MM-DD
  eventTime: string; // HH:mm
  dateDisplay: string;
  timeDisplay: string;
  targetIsoDate: string;
  locationDisplay: string;
  locationSearchQueries: string[];
  customGoogleMapsUrl: string;
  customLat: number | null;
  customLng: number | null;

  // Countdown Section
  countdownTitleKu: string;
  countdownReachedKu: string;
  countdownUnitDaysKu: string;
  countdownUnitHoursKu: string;
  countdownUnitMinutesKu: string;
  countdownUnitSecondsKu: string;

  // Story & Schedule Section
  storyTitleKu: string;
  storySubtitleKu: string;
  storyImage: string;
  storyTimelineHeadingKu: string;
  storyMilestones: StoryMilestone[];
  scheduleHeadingKu: string;
  ceremonySchedule: CeremonyScheduleItem[];
  specialNotesKu: string;

  // Venue Map Section
  venueSectionTitleKu: string;
  venueSectionSubtitleKu: string;
  venueCoupleLabelKu: string;
  venueTimeLabelKu: string;
  venuePinLinkLabelKu: string;
  venueOpenMapsButtonKu: string;
  venueMapDirectionsLabelKu: string;

  // Gallery Section
  galleryTitleKu: string;
  gallerySubtitleKu: string;
  galleryPhotos: GalleryPhoto[];
  galleryCardQuoteKu: string;
  showGalleryMonogramCard: boolean;

  // Guest Welcome, RSVP & Wishes Section
  guestWelcomeTitle: string;
  guestWelcomeMessage: string;
  rsvpFormTitleKu: string;
  rsvpFormSubtitleKu: string;
  rsvpNameLabelKu: string;
  rsvpNamePlaceholderKu: string;
  rsvpAttendanceLabelKu: string;
  rsvpAttendingYesKu: string;
  rsvpAttendingNoKu: string;
  rsvpCountLabelKu: string;
  rsvpCountUnitKu: string;
  rsvpMessageLabelKu: string;
  rsvpMessagePlaceholderKu: string;
  rsvpSubmitButtonKu: string;
  rsvpSuccessMessageKu: string;
  wishesWallTitleKu: string;
  wishesUnitLabelKu: string;

  // Footer
  footerCustomNoteKu: string;
  footerReplayButtonKu: string;
  footerCustomizeButtonKu: string;

  // Section Visibility Toggles
  showCountdownSection: boolean;
  showStorySection: boolean;
  showMapSection: boolean;
  showGallerySection: boolean;
  showRsvpSection: boolean;

  // Theme, Custom Colors, Music & Decorations
  themePreset: ThemePresetId;
  customPageBg: string;
  customHeroMid: string;
  customBlushGlow: string;
  customAccentGold: string;
  customAccentDeep: string;
  customInkPrimary: string;
  musicPreset: MusicPresetId;
  customAudioUrl: string;
  showFloatingPetals: boolean;
  showGoldenSparkles: boolean;
}

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'rings',
    src: ringsImg,
    titleKu: 'بەڵێنی هەمیشەیی',
    subtitleKu: 'ئەڵقەی هاوسەرگیریی ئەحمەد و ساڕە',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'floral-arch',
    src: floralArchImg,
    titleKu: 'کەشوهەوای گوڵ و ڕووناکی',
    subtitleKu: 'ڕازاندنەوەی شامپاین و عاجی شاهانە',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'banquet-hall',
    src: banquetHallImg,
    titleKu: 'شەوی پێشوازی و شادی',
    subtitleKu: 'میوانداری و دیداری خۆشەویستان',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'couple-twilight',
    src: coupleTwilightImg,
    titleKu: 'هەنگاوی یەکەمی ژیانی نوێ',
    subtitleKu: 'ڕێگای ئەوین و ئارامی لەژێر ڕووناکی ئێوارەدا',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-5',
  },
];

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  siteTitle: 'أحمد & سارة | Wedding Invitation',
  groom: 'ئەحمەد',
  bride: 'ساڕە',
  coupleDisplayAr: 'أحمد & سارة',
  coupleDisplayKu: 'ئەحمەد و ساڕە',
  monogramText: 'A&S',

  envelopeImage: envelopePearlImg,
  welcomeTitleKu: 'بەخێربێن بۆ شادیی ئەحمەد و ساڕە',
  openButtonKu: 'کردنەوەی بانگهێشتنامە',
  openButtonShortKu: 'بیکەوە',
  openingStatusTextKu: 'پەڕە دەکرێتەوە...',
  navInvitationLabelKu: 'بانگهێشتنامە',
  navStoryLabelKu: 'چیرۆک',
  navDetailsLabelKu: 'کات و شوێن',
  navGalleryLabelKu: 'گەلەری',
  navRsvpLabelKu: 'پیرۆزبایی',
  musicPlayLabelKu: 'مۆسیقا',
  musicPauseLabelKu: 'وەستاندن',

  heroImage: heroMistySwansImg,
  heroBadgeKu: 'بانگهێشتنامەی تایبەتی هاوسەرگیری',
  heroSubtitleKu:
    'بەختەوەری بۆ ئێمە لەم ژیانە نوێیەدا بە ئامادەبوونتان تەواو دەبێت',
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  invitationIntro: 'بە ناوی خوای گەورە و بە نیعمەتی ئەوەوە،',
  invitationBody:
    'بە دڵێکی پڕ لە خۆشی و شادی، بانگهێشتتان دەکەین بۆ ئاهەنگی هاوسەرگیریی:',
  invitationClosing:
    'بە ئامادەبوونی ئێوەی خۆشەویست، شادیی ئەم ڕۆژەمان تەواوتر دەبێت.',
  groomLabelKu: 'زاوا',
  brideLabelKu: 'بووک',
  dateLabelKu: 'بەروار',
  timeLabelKu: 'کات',
  locationLabelKu: 'شوێن',
  heroMapButtonKu: 'شوێن و نەخشەی هۆڵ',
  heroRsvpButtonKu: 'تۆمارکردنی ئامادەبوون',

  eventDate: '2026-12-11',
  eventTime: '16:00',
  dateDisplay: '12/11/2026',
  timeDisplay: '4:00 PM',
  targetIsoDate: '2026-12-11T16:00:00+03:00',
  locationDisplay: 'هۆڵی هەستی – سۆران',
  locationSearchQueries: [
    'هۆڵی هەستی سۆران',
    'Hasti Hall Soran',
    'Soran, Kurdistan Region, Iraq',
  ],
  customGoogleMapsUrl: '',
  customLat: null,
  customLng: null,

  countdownTitleKu: 'ئەو کاتەی ماوە بۆ شادییەکەمان',
  countdownReachedKu: 'ڕۆژی خۆشی و ئاهەنگ گەیشت – بەخێربێن!',
  countdownUnitDaysKu: 'ڕۆژ',
  countdownUnitHoursKu: 'کاتژمێر',
  countdownUnitMinutesKu: 'خولەک',
  countdownUnitSecondsKu: 'چرکە',

  storyTitleKu: 'چیرۆکی ئەوین و بەرنامەی ئاهەنگ',
  storySubtitleKu:
    'هەموو چیرۆکێکی جوان بە یەکەم نیگا دەست پێ دەکات و بە پەیمانێکی پیرۆز گەش دەکات',
  storyImage: coupleTwilightImg,
  storyTimelineHeadingKu: 'گەشتی ئەوینی ئێمە',
  storyMilestones: [
    {
      id: 'm1',
      dateLabel: 'یەکەم دیدار',
      titleKu: 'سەرەتای ناسین و ڕێز',
      descriptionKu:
        'ڕۆژێکی ئارام کە دوو دڵ بە ڕاستگۆیی و ڕێزەوە ڕێگای هاوبەشی خۆیان دۆزییەوە.',
    },
    {
      id: 'm2',
      dateLabel: 'پەیمانی ئەوین',
      titleKu: 'مارەبڕین و دیاری کردنی بەروار',
      descriptionKu:
        'بە بەرەکەتی خوای گەورە و ڕەزامەندی خێزانەکانمان بڕیاری ژیانی هاوبەشمان دا.',
    },
    {
      id: 'm3',
      dateLabel: '12/11/2026',
      titleKu: 'شەوی ئاهەنگ و خۆشی',
      descriptionKu:
        'چاوەڕوانی ئامادەبوونی ئێوەی خۆشەویستین تا پێکەوە ئەم ڕۆژە بکەینە یادگارییەکی هەمیشەیی.',
    },
  ],
  scheduleHeadingKu: 'بەرنامەی شەو و تێبینییەکان',
  ceremonySchedule: [
    { id: 's1', timeLabel: '4:00 PM', titleKu: 'پێشوازی لە میوانە بەڕێزەکان' },
    { id: 's2', timeLabel: '5:00 PM', titleKu: 'هاتنە ژوورەوەی بووک و زاوا و شیرینی' },
    { id: 's3', timeLabel: '6:30 PM', titleKu: 'شایی و وێنەگرتنی یادگاری' },
  ],
  specialNotesKu:
    'تکایە لە کاتی دیاریکراودا ئامادە بن؛ هاتنتان خۆشحاڵی و شانازییەکی گەورەیە بۆ هەردوو بنەماڵە.',

  venueSectionTitleKu: 'زانیارییەکانی ئاهەنگ و شوێنی هۆڵ',
  venueSectionSubtitleKu:
    'بۆ ئاسانکاری گەیشتنتان بۆ هۆڵی هەستی – سۆران، دەتوانن نەخشەی خوارەوە بەکاربهێنن یان بە کلیک شوێنەکە دیاری بکەن',
  venueCoupleLabelKu: 'بووک و زاوا',
  venueTimeLabelKu: 'کاتژمێر',
  venuePinLinkLabelKu: 'دیاریکردن یان گۆڕینی شوێن لەسەر نەخشە',
  venueOpenMapsButtonKu: 'کردنەوە لە Google Maps',
  venueMapDirectionsLabelKu: 'ئاراستە و ڕێنمایی',

  galleryTitleKu: 'گەلەری و یادگارییەکان',
  gallerySubtitleKu:
    'چەند دیمەنێکی هەڵبژێردراو لە کەشوهەوای شادی و هاوسەرگیریی ئەحمەد و ساڕە',
  galleryPhotos: DEFAULT_GALLERY_PHOTOS,
  galleryCardQuoteKu:
    'دوو دڵ بە یەک ئەوین، لە یەک ڕۆژی پیرۆزدا پەیمانی ژیانی هەمیشەیی دەبەستن',
  showGalleryMonogramCard: true,

  guestWelcomeTitle: 'میوانانی خۆشەویست و ئازیز',
  guestWelcomeMessage:
    'ئامادەبوونی ئێوە لەم شەوە پیرۆزەدا گەورەترین دیاری و جوانترین یادگارییە بۆ ئێمە. بە خۆشحاڵییەوە چاوەڕوانی دیدارتانین لە هۆڵی هەستی لە سۆران بۆ ئەوەی پێکەوە سەرەتای ژیانێکی نوێ پیرۆز بکەین.',
  rsvpFormTitleKu: 'دڵنیاکردنەوەی ئامادەبوون و پیرۆزبایی',
  rsvpFormSubtitleKu:
    'دەتوانیت ناوت تۆمار بکەیت و پەیامێکی پیرۆزبایی بۆ ئەحمەد و ساڕە جێبهێڵیت',
  rsvpNameLabelKu: 'ناوی تەواو',
  rsvpNamePlaceholderKu: 'نموونە: کاروان ئەحمەد',
  rsvpAttendanceLabelKu: 'باری ئامادەبوون',
  rsvpAttendingYesKu: 'ئامادە دەبم',
  rsvpAttendingNoKu: 'بە داخەوە ناتوانم',
  rsvpCountLabelKu: 'ژمارەی میوانەکان',
  rsvpCountUnitKu: 'کەس',
  rsvpMessageLabelKu: 'پەیامی پیرۆزبایی',
  rsvpMessagePlaceholderKu: 'هیوای خۆشی و بەختەوەریتان بۆ دەخوازین...',
  rsvpSubmitButtonKu: 'ناردنی پیرۆزبایی و تۆمارکردن',
  rsvpSuccessMessageKu:
    'سوپاس! پەیام و دڵنیاکردنەوەکەت بە سەرکەوتوویی تۆمارکرا.',
  wishesWallTitleKu: 'دیواری پیرۆزبایی میوانان',
  wishesUnitLabelKu: 'پەیام',

  footerCustomNoteKu: '',
  footerReplayButtonKu: 'دووبارە بینینی پەڕەی پێشوازی',
  footerCustomizeButtonKu: 'دەستکاریکردنی بانگهێشتنامە',

  showCountdownSection: true,
  showStorySection: true,
  showMapSection: true,
  showGallerySection: true,
  showRsvpSection: true,

  themePreset: 'blush-ivory',
  customPageBg: '',
  customHeroMid: '',
  customBlushGlow: '',
  customAccentGold: '',
  customAccentDeep: '',
  customInkPrimary: '',
  musicPreset: 'harp',
  customAudioUrl: '',
  showFloatingPetals: true,
  showGoldenSparkles: true,
};

export const WEDDING_DATA = DEFAULT_WEDDING_CONFIG;
export const GALLERY_PHOTOS = DEFAULT_GALLERY_PHOTOS;

export function formatDateTimeFromInputs(eventDate: string, eventTime: string) {
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(eventDate)
    ? eventDate
    : '2026-12-11';
  const safeTime = /^\d{2}:\d{2}$/.test(eventTime) ? eventTime : '16:00';
  const [y, m, d] = safeDate.split('-');
  const [hhStr, mmStr] = safeTime.split(':');
  const hh = Number(hhStr);
  const period = hh >= 12 ? 'PM' : 'AM';
  const hour12 = hh % 12 === 0 ? 12 : hh % 12;

  return {
    dateDisplay: `${m}/${d}/${y}`,
    timeDisplay: `${hour12}:${mmStr} ${period}`,
    targetIsoDate: `${safeDate}T${safeTime}:00+03:00`,
  };
}
