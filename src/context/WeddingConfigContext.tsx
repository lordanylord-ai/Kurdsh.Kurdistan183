import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_WEDDING_CONFIG,
  THEME_PRESETS,
  ThemePalette,
  WeddingConfig,
  formatDateTimeFromInputs,
} from '../config/wedding';

const CONFIG_STORAGE_KEY = 'ahmed_sara_wedding_config_v1';

interface WeddingConfigContextValue {
  config: WeddingConfig;
  palette: ThemePalette;
  updateConfig: (patch: Partial<WeddingConfig>) => void;
  resetConfig: () => void;
  isCustomizerOpen: boolean;
  setIsCustomizerOpen: (open: boolean) => void;
  isMapPinMode: boolean;
  setIsMapPinMode: (pinMode: boolean) => void;
  buildShareUrl: () => string;
}

const WeddingConfigContext = createContext<WeddingConfigContextValue | null>(
  null
);

function loadInitialConfig(): WeddingConfig {
  if (typeof window === 'undefined') return DEFAULT_WEDDING_CONFIG;

  let base = { ...DEFAULT_WEDDING_CONFIG };

  try {
    const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<WeddingConfig>;
      base = { ...base, ...parsed };
    }
  } catch {
    // Ignore storage read failure
  }

  // Allow shared URL customization overrides via ?invite=
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('invite');
    if (encoded) {
      const jsonStr = decodeURIComponent(escape(atob(encoded)));
      const sharedOverrides = JSON.parse(jsonStr) as Partial<WeddingConfig>;
      base = { ...base, ...sharedOverrides };
    }
  } catch {
    // Ignore invalid invite query param
  }

  return base;
}

export const WeddingConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<WeddingConfig>(loadInitialConfig);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isMapPinMode, setIsMapPinMode] = useState(false);

  const palette = useMemo<ThemePalette>(() => {
    const base =
      THEME_PRESETS[config.themePreset] || THEME_PRESETS['blush-ivory'];
    return {
      ...base,
      pageBg: config.customPageBg || base.pageBg,
      heroMid: config.customHeroMid || base.heroMid,
      blushGlow: config.customBlushGlow || base.blushGlow,
      accentGold: config.customAccentGold || base.accentGold,
      accentDeep: config.customAccentDeep || base.accentDeep,
      inkPrimary: config.customInkPrimary || base.inkPrimary,
    };
  }, [
    config.themePreset,
    config.customPageBg,
    config.customHeroMid,
    config.customBlushGlow,
    config.customAccentGold,
    config.customAccentDeep,
    config.customInkPrimary,
  ]);

  useEffect(() => {
    try {
      // Avoid storing giant inline base64 audio strings in localStorage
      const toPersist: WeddingConfig = {
        ...config,
        customAudioUrl: config.customAudioUrl.startsWith('blob:')
          ? ''
          : config.customAudioUrl,
      };
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(toPersist));
    } catch {
      // Ignore quota exceeded
    }
  }, [config]);

  useEffect(() => {
    document.title = config.siteTitle;
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', palette.pageBg);
    root.style.setProperty('--theme-accent', palette.accentGold);
    root.style.setProperty('--theme-accent-deep', palette.accentDeep);
    root.style.setProperty('--theme-ink', palette.inkPrimary);
    root.style.setProperty('--theme-ink-muted', palette.inkMuted);
    root.style.setProperty('--theme-blush', palette.blushGlow);
  }, [config.siteTitle, palette]);

  const updateConfig = useCallback((patch: Partial<WeddingConfig>) => {
    setConfig((prev) => {
      const next: WeddingConfig = { ...prev, ...patch };
      if (patch.eventDate !== undefined || patch.eventTime !== undefined) {
        const formatted = formatDateTimeFromInputs(
          next.eventDate,
          next.eventTime
        );
        next.dateDisplay = formatted.dateDisplay;
        next.timeDisplay = formatted.timeDisplay;
        next.targetIsoDate = formatted.targetIsoDate;
      }
      if (patch.groom !== undefined || patch.bride !== undefined) {
        const prevCoupleAuto = `${prev.groom} و ${prev.bride}`;
        const prevWelcomeAuto = `بەخێربێن بۆ شادیی ${prev.groom} و ${prev.bride}`;
        if (
          patch.coupleDisplayKu === undefined &&
          prev.coupleDisplayKu === prevCoupleAuto
        ) {
          next.coupleDisplayKu = `${next.groom} و ${next.bride}`;
        }
        if (
          patch.welcomeTitleKu === undefined &&
          prev.welcomeTitleKu === prevWelcomeAuto
        ) {
          next.welcomeTitleKu = `بەخێربێن بۆ شادیی ${next.groom} و ${next.bride}`;
        }
      }
      if (patch.locationDisplay !== undefined && !patch.locationSearchQueries) {
        next.locationSearchQueries = [
          next.locationDisplay,
          ...DEFAULT_WEDDING_CONFIG.locationSearchQueries,
        ];
      }
      return next;
    });
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_WEDDING_CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const buildShareUrl = useCallback(() => {
    if (typeof window === 'undefined') return '';
    const baseUrl = window.location.href
      .split('?')[0]
      .replace(/^(https?:\/\/)ais-dev-/i, '$1ais-pre-');

    const diff: Record<string, unknown> = {};
    let hasChanges = false;

    const allKeys = Object.keys(
      DEFAULT_WEDDING_CONFIG
    ) as (keyof WeddingConfig)[];

    for (const key of allKeys) {
      const currentVal = config[key];
      const defaultVal = DEFAULT_WEDDING_CONFIG[key];

      if (JSON.stringify(currentVal) === JSON.stringify(defaultVal)) {
        continue;
      }

      // Skip huge local file data URIs or blob URLs so share links stay compact
      if (
        typeof currentVal === 'string' &&
        (currentVal.startsWith('data:') || currentVal.startsWith('blob:'))
      ) {
        continue;
      }

      if (key === 'galleryPhotos') {
        const compactPhotos = config.galleryPhotos.filter(
          (p) => !p.src.startsWith('data:') && !p.src.startsWith('blob:')
        );
        if (
          JSON.stringify(compactPhotos) !== JSON.stringify(defaultVal)
        ) {
          diff[key] = compactPhotos;
          hasChanges = true;
        }
        continue;
      }

      diff[key] = currentVal;
      hasChanges = true;
    }

    if (!hasChanges) return baseUrl;

    try {
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(diff))));
      return `${baseUrl}?invite=${encodeURIComponent(encoded)}`;
    } catch {
      return baseUrl;
    }
  }, [config]);

  const value = useMemo(
    () => ({
      config,
      palette,
      updateConfig,
      resetConfig,
      isCustomizerOpen,
      setIsCustomizerOpen,
      isMapPinMode,
      setIsMapPinMode,
      buildShareUrl,
    }),
    [
      config,
      palette,
      updateConfig,
      resetConfig,
      isCustomizerOpen,
      isMapPinMode,
      buildShareUrl,
    ]
  );

  return (
    <WeddingConfigContext.Provider value={value}>
      {children}
    </WeddingConfigContext.Provider>
  );
};

export function useWeddingConfig(): WeddingConfigContextValue {
  const ctx = useContext(WeddingConfigContext);
  if (!ctx) {
    throw new Error(
      'useWeddingConfig must be used inside WeddingConfigProvider'
    );
  }
  return ctx;
}
