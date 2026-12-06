import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  MapMouseEvent,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Calendar,
  Check,
  Clock,
  Crosshair,
  ExternalLink,
  MapPin,
  Navigation,
  RotateCcw,
} from 'lucide-react';
import { useWeddingConfig } from '../context/WeddingConfigContext';

interface ResolvedVenue {
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
}

const VenueMapCanvas: React.FC = () => {
  const { config, updateConfig, isMapPinMode, setIsMapPinMode } =
    useWeddingConfig();
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const mapInstance = useMap();

  const fallbackMapsUrl =
    config.customGoogleMapsUrl.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      config.locationDisplay
    )}`;

  const [searchedVenue, setSearchedVenue] = useState<ResolvedVenue | null>(
    null
  );
  const [pinnedAddressNote, setPinnedAddressNote] = useState<string | null>(
    null
  );
  const [pinSavedToast, setPinSavedToast] = useState(false);
  const [isSearching, setIsSearching] = useState(
    config.customLat === null || config.customLng === null
  );
  const [searchError, setSearchError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(
    null
  );

  const hasCustomPin =
    config.customLat !== null &&
    config.customLng !== null &&
    Number.isFinite(config.customLat) &&
    Number.isFinite(config.customLng);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      setSearchError(
        'ئێستا نەخشەکە بار ناکرێت، دەتوانیت ڕاستەوخۆ لە Google Maps بیکەیتەوە.'
      );
      setIsSearching(false);
    }
  }, [apiStatus]);

  useEffect(() => {
    if (hasCustomPin) {
      setIsSearching(false);
      setSearchError(null);
      return;
    }

    if (!placesLib) return;

    const requestKey = config.locationSearchQueries.join('|');
    if (lastFetchedKeyRef.current === requestKey && searchedVenue) {
      setIsSearching(false);
      return;
    }

    let cancelled = false;

    const runSearch = async () => {
      setIsSearching(true);
      setSearchError(null);

      try {
        let matchedPlace: {
          displayName?: string | null;
          formattedAddress?: string | null;
          googleMapsURI?: string | null;
          location?: { lat: () => number; lng: () => number } | null;
        } | null = null;

        for (const query of config.locationSearchQueries) {
          const response = await placesLib.Place.searchByText({
            textQuery: query,
            fields: [
              'displayName',
              'location',
              'formattedAddress',
              'googleMapsURI',
            ],
            maxResultCount: 1,
            region: 'iq',
          });

          if (response.places && response.places.length > 0) {
            const candidate = response.places[0];
            if (candidate.location) {
              matchedPlace = candidate;
              break;
            }
          }
        }

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        if (matchedPlace && matchedPlace.location) {
          const lat = matchedPlace.location.lat();
          const lng = matchedPlace.location.lng();
          setSearchedVenue({
            displayName: matchedPlace.displayName || config.locationDisplay,
            formattedAddress:
              matchedPlace.formattedAddress || config.locationDisplay,
            location: { lat, lng },
            googleMapsURI:
              config.customGoogleMapsUrl.trim() ||
              matchedPlace.googleMapsURI ||
              `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          });
        } else {
          setSearchError(
            'شوێنی وردی هۆڵەکە لە نەخشەدا نەدۆزرایەوە، دەتوانیت دوگمەی خوارەوە بەکاربهێنیت.'
          );
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError(
          'بارکردنی نەخشە سنووردار بووە. دەتوانیت بە دوگمەی خوارەوە ڕێنمایی ڕێگا وەربگریت.'
        );
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    };

    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      void inFlightRef.current.promise;
    } else {
      const promise = runSearch();
      inFlightRef.current = { key: requestKey, promise };
    }

    return () => {
      cancelled = true;
    };
  }, [
    hasCustomPin,
    placesLib,
    config.locationSearchQueries,
    config.locationDisplay,
    config.customGoogleMapsUrl,
    searchedVenue,
  ]);

  const applyPinnedCoordinates = useCallback(
    async (lat: number, lng: number, placeId?: string | null) => {
      const roundedLat = Number(lat.toFixed(6));
      const roundedLng = Number(lng.toFixed(6));
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${roundedLat},${roundedLng}`;

      let resolvedName: string | null = null;
      let resolvedAddress: string | null = null;

      if (placeId && placesLib) {
        try {
          const place = new placesLib.Place({ id: placeId });
          await place.fetchFields({
            fields: ['displayName', 'formattedAddress'],
          });
          resolvedName = place.displayName || null;
          resolvedAddress = place.formattedAddress || null;
        } catch {
          // Non-fatal: fallback to coordinates label
        }
      }

      updateConfig({
        customLat: roundedLat,
        customLng: roundedLng,
        customGoogleMapsUrl: mapsUrl,
        ...(resolvedName ? { locationDisplay: resolvedName } : {}),
      });

      setPinnedAddressNote(
        resolvedAddress ||
          `شوێنی دیاریکراو (${roundedLat.toFixed(4)}, ${roundedLng.toFixed(4)})`
      );
      setInfoOpen(true);
      setPinSavedToast(true);
      window.setTimeout(() => setPinSavedToast(false), 2600);
    },
    [placesLib, updateConfig]
  );

  const handleMapClick = useCallback(
    (event: MapMouseEvent) => {
      if (!isMapPinMode) return;
      const latLng = event.detail.latLng;
      if (!latLng) return;
      void applyPinnedCoordinates(latLng.lat, latLng.lng, event.detail.placeId);
    },
    [isMapPinMode, applyPinnedCoordinates]
  );

  const handleMarkerDragEnd = useCallback(
    (event: {
      latLng?: { lat: () => number; lng: () => number } | null;
    }) => {
      const lat = event.latLng?.lat();
      const lng = event.latLng?.lng();
      if (lat === undefined || lng === undefined) return;
      void applyPinnedCoordinates(lat, lng, null);
    },
    [applyPinnedCoordinates]
  );

  const handleResetPin = useCallback(() => {
    setPinnedAddressNote(null);
    updateConfig({
      customLat: null,
      customLng: null,
      customGoogleMapsUrl: '',
    });
    lastFetchedKeyRef.current = null;
    if (searchedVenue && mapInstance) {
      mapInstance.panTo(searchedVenue.location);
    }
  }, [updateConfig, searchedVenue, mapInstance]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const activeVenue: ResolvedVenue | null = hasCustomPin
    ? {
        displayName: config.locationDisplay,
        formattedAddress:
          pinnedAddressNote ||
          `${config.locationDisplay} (${config.customLat!.toFixed(
            4
          )}, ${config.customLng!.toFixed(4)})`,
        location: { lat: config.customLat!, lng: config.customLng! },
        googleMapsURI:
          config.customGoogleMapsUrl.trim() ||
          `https://www.google.com/maps/search/?api=1&query=${config.customLat},${config.customLng}`,
      }
    : searchedVenue;

  if (isSearching && !activeVenue) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] rounded-2xl bg-[#F3ECE0] border border-[#B88A36]/25 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div
          className="w-10 h-10 rounded-full border-2 border-[#B88A36]/30 border-t-[#B88A36] animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-[#5C5144]">
          دۆزینەوەی شوێنی {config.locationDisplay} لەسەر نەخشە...
        </p>
      </div>
    );
  }

  if ((searchError || !activeVenue) && !hasCustomPin) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] rounded-2xl bg-[#F3ECE0] border border-[#B88A36]/25 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <MapPin className="w-10 h-10 text-[#9B7424]" aria-hidden="true" />
        <div className="max-w-md space-y-2">
          <h3 className="font-display text-2xl font-bold text-[#1C1712]">
            {config.locationDisplay}
          </h3>
          <p className="text-sm text-[#5C5144]">
            {searchError ||
              `بۆ بینینی ڕێگای وردی ${config.locationDisplay}، لە Google Maps بیکەرەوە.`}
          </p>
        </div>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-foil-button inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[#1A1308] font-semibold text-sm transition-transform hover:scale-[1.02]"
        >
          <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{config.venueOpenMapsButtonKu}</span>
        </a>
      </div>
    );
  }

  const venue = activeVenue!;
  const navigationHref =
    config.customGoogleMapsUrl.trim() || venue.googleMapsURI;

  return (
    <div className="space-y-3.5">
      {/* Interactive Click-to-Pin Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMapPinMode(!isMapPinMode)}
            aria-pressed={isMapPinMode}
            className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              isMapPinMode
                ? 'bg-[#1C1712] text-[#F3E5AB] border border-[#D4AF37] shadow-md'
                : 'bg-[#FAF6EE] text-[#4A381C] border border-[#B88A36]/35 hover:bg-[#F3ECE0]'
            }`}
          >
            {isMapPinMode ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تەواو بوو (پاراستنی شوێن)</span>
              </>
            ) : (
              <>
                <Crosshair className="w-4 h-4 shrink-0 text-[#9B7424]" aria-hidden="true" />
                <span>دیاریکردنی شوێن بە کلیک لەسەر نەخشە</span>
              </>
            )}
          </button>

          {hasCustomPin && (
            <button
              type="button"
              onClick={handleResetPin}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-white/80 border border-[#B88A36]/25 text-xs font-medium text-[#5C462B] hover:text-[#1C1712] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>گەڕانەوە بۆ شوێنی سەرەکی</span>
            </button>
          )}
        </div>

        {pinSavedToast && (
          <span className="text-xs font-semibold text-[#7A5919] bg-[#F5EBD6] border border-[#C8A24A]/40 px-3 py-1.5 rounded-xl">
            شوێنی نوێ لەسەر نەخشە دیاریکرا ✓
          </span>
        )}
      </div>

      {/* Live Instructional Prompt when Pin Mode is Active */}
      {isMapPinMode && (
        <div className="rounded-xl bg-[#FDF5E3] border border-[#D4AF37]/50 px-4 py-2.5 text-xs sm:text-sm text-[#5A421A] flex items-center gap-2">
          <Crosshair className="w-4 h-4 text-[#9B7424] shrink-0" aria-hidden="true" />
          <span>
            کلیک لە هەر شوێنێکی نەخشەکە بکە یان نیشانەکە ڕابکێشە بۆ دیاریکردنی شوێنی هۆڵەکە.
          </span>
        </div>
      )}

      {/* Map Frame */}
      <div
        className={`w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border transition-all shadow-[0_16px_40px_-20px_rgba(28,23,18,0.25)] ${
          isMapPinMode
            ? 'border-[#D4AF37] ring-4 ring-[#D4AF37]/25 cursor-crosshair'
            : 'border-[#B88A36]/30'
        }`}
      >
        <GoogleMap
          defaultCenter={venue.location}
          defaultZoom={15}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          clickableIcons={!isMapPinMode}
          onClick={handleMapClick}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={venue.location}
            title={venue.displayName}
            draggable={isMapPinMode}
            onClick={handleMarkerClick}
            onDragEnd={handleMarkerDragEnd}
          >
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full bg-[#1C1712] border-2 border-[#D4AF37] shadow-lg flex items-center justify-center text-[#F3E5AB] transition-transform ${
                  isMapPinMode ? 'scale-110 animate-bounce' : ''
                }`}
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              onCloseClick={() => setInfoOpen(false)}
              maxWidth={260}
            >
              <div dir="rtl" className="p-1 text-right font-sans">
                <p className="font-bold text-[#1C1712] text-sm mb-1">
                  {venue.displayName}
                </p>
                <p className="text-xs text-[#5C5144] mb-2">
                  {venue.formattedAddress}
                </p>
                <a
                  href={navigationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B7424] underline"
                >
                  <span>{config.venueMapDirectionsLabelKu}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="text-sm text-[#4A3F33]">
          <span className="font-semibold text-[#1C1712]">
            {venue.displayName}
          </span>
          <span className="mx-2 text-[#B88A36]" aria-hidden="true">
            ·
          </span>
          <span>{venue.formattedAddress}</span>
        </div>

        <a
          href={navigationHref}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-foil-button inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl text-[#1A1308] font-semibold text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
        >
          <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{config.venueOpenMapsButtonKu}</span>
        </a>
      </div>
    </div>
  );
};

export const VenueMapSection: React.FC = () => {
  const { config, setIsMapPinMode } = useWeddingConfig();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const fallbackMapsUrl =
    config.customGoogleMapsUrl.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      config.locationDisplay
    )}`;

  return (
    <section id="event-details" className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1712] text-balance mb-3">
            {config.venueSectionTitleKu}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5144]">
            {config.venueSectionSubtitleKu}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Event Information Panel */}
          <div className="lg:col-span-4 ivory-glass rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="pb-5 border-b border-[#B88A36]/20">
                <p className="text-xs text-[#7A6B58] mb-1">
                  {config.venueCoupleLabelKu}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold gold-text-3d">
                  {config.coupleDisplayKu}
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <Calendar
                  className="w-5 h-5 text-[#9B7424] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[#7A6B58] mb-0.5">
                    {config.dateLabelKu}
                  </p>
                  <p
                    dir="ltr"
                    className="font-editorial text-xl font-semibold text-[#1C1712] tabular-nums text-right"
                  >
                    {config.dateDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#9B7424] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[#7A6B58] mb-0.5">
                    {config.venueTimeLabelKu}
                  </p>
                  <p
                    dir="ltr"
                    className="font-editorial text-xl font-semibold text-[#1C1712] tabular-nums text-right"
                  >
                    {config.timeDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#9B7424] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-[#7A6B58] mb-0.5">
                      {config.locationLabelKu}
                    </p>
                    <p className="text-base sm:text-lg font-semibold text-[#1C1712]">
                      {config.locationDisplay}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMapPinMode(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B7424] hover:text-[#705012] underline underline-offset-4 cursor-pointer"
                  >
                    <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{config.venuePinLinkLabelKu}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#B88A36]/20 text-xs sm:text-sm text-[#5C5144] leading-relaxed">
              {config.specialNotesKu}
            </div>
          </div>

          {/* Interactive Google Map Container */}
          <div className="lg:col-span-8 ivory-glass rounded-3xl p-4 sm:p-5">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                libraries={['places', 'marker']}
                language="ckb"
                region="IQ"
              >
                <VenueMapCanvas />
              </APIProvider>
            ) : (
              <div className="w-full h-[380px] sm:h-[440px] rounded-2xl bg-[#F3ECE0] border border-[#B88A36]/25 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <MapPin className="w-10 h-10 text-[#9B7424]" aria-hidden="true" />
                <p className="font-display text-2xl font-bold text-[#1C1712]">
                  {config.locationDisplay}
                </p>
                <p className="text-sm text-[#5C5144] max-w-md">
                  دەتوانیت ڕاستەوخۆ شوێنی {config.locationDisplay} لە Google Maps بکەیتەوە.
                </p>
                <a
                  href={fallbackMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-foil-button inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-xl text-[#1A1308] font-semibold text-sm"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{config.venueOpenMapsButtonKu}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
