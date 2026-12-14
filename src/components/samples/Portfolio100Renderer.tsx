import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteLanguage } from '../../data/siteContent';
import { Portfolio100DesignItem } from '../../data/samples/portfolio100Data';
import { LogoPlacement, OfficialBasluneLogo } from '../OfficialBasluneLogo';
import { withBase } from '../../utils/assetPath';

interface Portfolio100RendererProps {
  item: Portfolio100DesignItem;
  language: SiteLanguage;
  previewMode?: 'card' | 'modal';
}

function SafeArtworkPhoto({
  src,
  alt,
  fallbackBg,
}: {
  src?: string;
  alt: string;
  fallbackBg: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="h-full w-full"
        style={{ backgroundColor: fallbackBg }}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={withBase(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

function LogoAnchor({
  item,
  overridePlacement,
}: {
  item: Portfolio100DesignItem;
  overridePlacement?: LogoPlacement;
}) {
  return (
    <OfficialBasluneLogo
      size={item.logoSize}
      frame={item.logoFrame}
      alt={`BASLUNE — ${item.code}`}
      className={
        (overridePlacement ?? item.logoPlacement) === 'center-seal'
          ? 'mx-auto'
          : ''
      }
    />
  );
}

function HeaderCornerRow({
  item,
  textColor,
  mutedColor,
}: {
  item: Portfolio100DesignItem;
  textColor: string;
  mutedColor: string;
}) {
  const showLogoHere = item.logoPlacement.startsWith('top');
  const isRight = item.logoPlacement === 'top-right';
  const isCenter = item.logoPlacement === 'top-center';

  if (isCenter) {
    return (
      <div className="flex flex-col items-center gap-1.5 text-center">
        <LogoAnchor item={item} />
        <span
          dir="ltr"
          className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] [unicode-bidi:isolate]"
          style={{ color: mutedColor }}
        >
          {item.artworkTag}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-start justify-between gap-2 ${
        isRight ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {showLogoHere ? (
        <LogoAnchor item={item} />
      ) : (
        <span
          dir="ltr"
          className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] [unicode-bidi:isolate]"
          style={{ color: mutedColor }}
        >
          {item.code}
        </span>
      )}
      <span
        dir="ltr"
        className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] [unicode-bidi:isolate]"
        style={{ color: textColor }}
      >
        {item.artworkTag}
      </span>
    </div>
  );
}

export function Portfolio100Artwork({
  item,
  language,
  previewMode = 'card',
}: Portfolio100RendererProps) {
  const isEnglish = language === 'en';
  const headline = item.artworkHeadline[language];
  const subline = item.artworkSubline[language];
  const title = item.title[language];
  const pal = item.palette;

  const aspectClass =
    previewMode === 'modal'
      ? item.aspect === 'landscape'
        ? 'aspect-[16/10]'
        : item.aspect === 'tall'
          ? 'aspect-[9/14] max-h-[520px] mx-auto'
          : item.aspect === 'portrait'
            ? 'aspect-[4/5] max-h-[520px] mx-auto'
            : 'aspect-square max-h-[500px] mx-auto'
      : 'aspect-[4/3]';

  const renderInner = () => {
    switch (item.archetype) {
      /* =====================================================================
         GRAPHIC DESIGN ARCHETYPES (G1 – G10)
         ===================================================================== */
      case 'G1_stationery': {
        const isDuplex = item.motif === 'duplex-card-stack';
        const isLetterhead = item.motif === 'executive-letterhead';
        const isMetal = item.motif === 'metal-vip-card';

        if (isLetterhead) {
          return (
            <div
              className="relative flex h-full w-full flex-col items-center justify-between p-4 sm:p-5"
              style={{ backgroundColor: pal.bg }}
            >
              <div
                className="flex h-full w-full max-w-[82%] flex-col justify-between border bg-white/95 p-3.5 shadow-sm"
                style={{
                  borderColor: 'rgba(24,29,26,0.14)',
                  color: pal.ink,
                }}
              >
                <div className="flex flex-col items-center border-b pb-2.5 text-center" style={{ borderColor: 'rgba(24,29,26,0.1)' }}>
                  <LogoAnchor item={item} />
                  <p className="mt-1.5 text-[10px] font-bold tracking-[0.14em]" style={{ color: pal.accent }}>
                    {headline}
                  </p>
                </div>
                <div className="my-auto space-y-1.5 py-2 opacity-65">
                  <div className="h-1 w-16 rounded-full" style={{ backgroundColor: pal.accent }} />
                  <div className="h-1 w-full rounded-full bg-black/15" />
                  <div className="h-1 w-11/12 rounded-full bg-black/15" />
                  <div className="h-1 w-4/5 rounded-full bg-black/15" />
                </div>
                <div className="flex items-center justify-between border-t pt-1.5 text-[8.5px]" style={{ borderColor: 'rgba(24,29,26,0.1)', color: pal.muted }}>
                  <span className="truncate">{subline}</span>
                  <span dir="ltr" className="font-mono-tech">{item.artworkTag}</span>
                </div>
              </div>
            </div>
          );
        }

        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-4 sm:p-5"
            style={{ backgroundColor: pal.bg }}
          >
            {/* Ambient subtle backdrop card */}
            <div
              aria-hidden="true"
              className={`absolute h-[62%] w-[74%] rounded-xl border ${
                isDuplex ? '-rotate-3 translate-x-2 -translate-y-2' : 'translate-x-2 translate-y-2'
              }`}
              style={{
                backgroundColor: pal.dark ? 'rgba(255,255,255,0.06)' : 'rgba(24,29,26,0.05)',
                borderColor: pal.accent,
                opacity: 0.45,
              }}
            />
            {/* Foreground stationery card */}
            <div
              className={`relative z-10 flex h-[68%] w-[82%] flex-col justify-between rounded-xl border p-3.5 shadow-lg ${
                isMetal ? 'bg-gradient-to-br from-[#232931] via-[#171B20] to-[#111417]' : ''
              }`}
              style={{
                backgroundColor: isMetal ? undefined : pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.35)' : 'rgba(24,29,26,0.14)',
                color: pal.ink,
              }}
            >
              <div className="flex items-start justify-between gap-2">
                {item.logoPlacement.startsWith('top') ? (
                  <LogoAnchor item={item} />
                ) : (
                  <span
                    dir="ltr"
                    className="font-mono-tech text-[9px] font-semibold tracking-[0.18em]"
                    style={{ color: pal.accent }}
                  >
                    {item.artworkTag}
                  </span>
                )}
                <span
                  dir="ltr"
                  className="font-mono-tech text-[8.5px] opacity-70"
                  style={{ color: pal.muted }}
                >
                  {item.code}
                </span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="truncate text-xs font-extrabold sm:text-sm">{headline}</h4>
                  <p className="mt-0.5 truncate text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>
                    {subline}
                  </p>
                </div>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }

      case 'G2_magazine': {
        const hasPhoto = Boolean(item.photoSrc);
        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-3 sm:p-4"
            style={{ backgroundColor: pal.bg }}
          >
            {/* Book/Magazine Cover Frame */}
            <div
              className="relative flex h-full w-[76%] flex-col justify-between overflow-hidden rounded-lg border shadow-md"
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.3)' : 'rgba(24,29,26,0.16)',
                color: pal.ink,
              }}
            >
              {/* Left spine crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 start-0 w-2 border-e bg-black/10"
                style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }}
              />

              {hasPhoto && (
                <>
                  <div className="absolute inset-0">
                    <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/65"
                  />
                </>
              )}

              <div className="relative z-10 flex h-full flex-col justify-between p-3 sm:p-4">
                <HeaderCornerRow
                  item={item}
                  textColor={hasPhoto ? '#EFE5CE' : pal.accent}
                  mutedColor={hasPhoto ? '#D4CBB8' : pal.muted}
                />

                <div className={item.logoPlacement === 'top-center' ? 'text-center' : ''}>
                  <div
                    className="mb-1.5 h-px w-10"
                    style={{
                      backgroundColor: hasPhoto ? '#C8AE7D' : pal.accent,
                      marginInline: item.logoPlacement === 'top-center' ? 'auto' : undefined,
                    }}
                  />
                  <h4
                    className="text-xs font-extrabold leading-snug sm:text-sm"
                    style={{ color: hasPhoto ? '#FAF6EE' : pal.ink }}
                  >
                    {headline}
                  </h4>
                  <p
                    className="mt-0.5 line-clamp-2 text-[9.5px] sm:text-[10.5px]"
                    style={{ color: hasPhoto ? '#D8D2C5' : pal.muted }}
                  >
                    {subline}
                  </p>
                  {item.logoPlacement.startsWith('bottom') && (
                    <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-2">
                      <LogoAnchor item={item} />
                      <span dir="ltr" className="font-mono-tech text-[8.5px]" style={{ color: hasPhoto ? '#C8AE7D' : pal.accent }}>
                        {item.artworkTag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'G3_poster': {
        const hasPhoto = Boolean(item.photoSrc);
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            {/* Geometric Modernist Arcs / Swiss Grid */}
            {!hasPhoto && (
              <svg
                viewBox="0 0 240 180"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <circle cx="185" cy="52" r="56" stroke={pal.accent} strokeWidth="1.2" fill="none" />
                <circle cx="185" cy="52" r="32" fill={pal.accent} fillOpacity="0.18" />
                <line x1="18" y1="0" x2="18" y2="180" stroke={pal.accent} strokeOpacity="0.35" strokeWidth="0.7" />
                <line x1="0" y1="138" x2="240" y2="138" stroke={pal.accent} strokeOpacity="0.35" strokeWidth="0.7" />
              </svg>
            )}

            {hasPhoto && (
              <div className="relative z-10 mx-auto mt-1 h-[54%] w-[78%] overflow-hidden border border-black/15 shadow-sm">
                <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
              </div>
            )}

            <div className="relative z-10 flex items-start justify-between gap-2">
              {item.logoPlacement.startsWith('top') ? (
                <LogoAnchor item={item} />
              ) : (
                <span dir="ltr" className="font-mono-tech text-[9px] font-bold tracking-[0.18em]" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
              )}
              <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.muted }}>
                {item.code}
              </span>
            </div>

            <div className="relative z-10 mt-auto flex items-end justify-between gap-3 border-t pt-2.5" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.14)' : 'rgba(24,29,26,0.14)' }}>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-extrabold leading-snug sm:text-sm">{headline}</h4>
                <p className="mt-0.5 truncate text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>
                  {subline}
                </p>
              </div>
              {!item.logoPlacement.startsWith('top') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      case 'G4_packaging': {
        const hasPhoto = Boolean(item.photoSrc);
        if (hasPhoto) {
          return (
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
              <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/55" />
              <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-[#FAF6EE] sm:p-4">
                <HeaderCornerRow item={item} textColor="#C8AE7D" mutedColor="#E2DCD0" />
                <div className="flex items-end justify-between gap-2 rounded-lg border border-white/15 bg-black/45 p-2.5 backdrop-blur-xs">
                  <div className="min-w-0">
                    <h4 className="truncate text-xs font-extrabold sm:text-sm">{headline}</h4>
                    <p className="mt-0.5 truncate text-[9.5px] text-[#D8D3C8] sm:text-[10.5px]">{subline}</p>
                  </div>
                  {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
                </div>
              </div>
            </div>
          );
        }

        // Tactile Packaging Silhouette (Tin / Bottle / Sleeve / Candle)
        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div
              className="relative flex h-full w-[66%] flex-col items-center justify-between rounded-2xl border p-3.5 text-center shadow-md"
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.32)' : 'rgba(24,29,26,0.14)',
              }}
            >
              <span dir="ltr" className="font-mono-tech text-[8.5px] tracking-[0.18em]" style={{ color: pal.accent }}>
                {item.artworkTag}
              </span>
              <LogoAnchor item={item} overridePlacement="center-seal" />
              <div className="w-full border-t pt-2" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.1)' }}>
                <h4 className="truncate text-xs font-extrabold">{headline}</h4>
                <p className="mt-0.5 truncate text-[9.5px]" style={{ color: pal.muted }}>{subline}</p>
              </div>
            </div>
          </div>
        );
      }

      case 'G5_signage': {
        const hasPhoto = Boolean(item.photoSrc);
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            {hasPhoto && (
              <>
                <div className="absolute inset-0">
                  <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/50" />
              </>
            )}

            <div className="relative z-10 flex items-center justify-between">
              <span
                dir="ltr"
                className="font-mono-tech text-[9px] font-semibold tracking-[0.18em]"
                style={{ color: hasPhoto ? '#C8AE7D' : pal.accent }}
              >
                {item.artworkTag}
              </span>
              {item.logoPlacement.startsWith('top') && <LogoAnchor item={item} />}
            </div>

            {item.logoPlacement === 'center-seal' && (
              <div className="relative z-10 my-auto flex flex-col items-center rounded-xl border border-black/10 bg-white/75 px-5 py-4 text-center backdrop-blur-xs">
                <LogoAnchor item={item} />
                <h4 className="mt-2 text-xs font-extrabold text-[#111513]">{headline}</h4>
              </div>
            )}

            {/* Architectural Plaque / Banner Footer */}
            <div
              className="relative z-10 mt-auto flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5"
              style={{
                backgroundColor: hasPhoto ? 'rgba(17,21,19,0.88)' : pal.surface,
                borderColor: hasPhoto ? 'rgba(200,174,125,0.4)' : 'rgba(24,29,26,0.14)',
                color: hasPhoto ? '#FAF6EE' : pal.ink,
              }}
            >
              <div className="min-w-0">
                <h4 className="truncate text-xs font-extrabold">{headline}</h4>
                <p className="mt-0.5 truncate text-[9.5px]" style={{ color: hasPhoto ? '#C8C3B8' : pal.muted }}>
                  {subline}
                </p>
              </div>
              {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      case 'G6_certificate': {
        const isTicket = item.motif === 'perforated-gala-ticket';
        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div
              className={`relative flex h-full w-full flex-col justify-between border-2 p-3.5 ${
                isTicket ? 'rounded-2xl border-dashed' : 'rounded-lg'
              }`}
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.accent,
              }}
            >
              <HeaderCornerRow item={item} textColor={pal.accent} mutedColor={pal.muted} />

              <div className="my-auto text-center">
                <p className="font-mono-tech text-[9px] tracking-[0.2em]" style={{ color: pal.accent }}>
                  {item.code} · {item.artworkTag}
                </p>
                <h4 className="mt-1 text-xs font-extrabold sm:text-sm">{headline}</h4>
                <p className="mt-0.5 text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>
                  {subline}
                </p>
              </div>

              <div className="flex items-center justify-between border-t pt-2" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.12)' }}>
                <span className="font-mono-tech text-[8.5px]" style={{ color: pal.muted }}>BASLUNE ARCHIVE</span>
                {item.logoPlacement.startsWith('bottom') || item.logoPlacement === 'center-seal' ? (
                  <LogoAnchor item={item} />
                ) : (
                  <span className="h-1 w-10 rounded-full" style={{ backgroundColor: pal.accent }} />
                )}
              </div>
            </div>
          </div>
        );
      }

      case 'G7_spread': {
        const isVinyl = item.motif === 'vinyl-sleeve-disc';
        if (isVinyl) {
          return (
            <div
              className="relative flex h-full w-full items-center justify-center p-4"
              style={{ backgroundColor: pal.bg, color: pal.ink }}
            >
              {/* Protruding vinyl record disc */}
              <div
                aria-hidden="true"
                className="absolute end-5 h-[68%] aspect-square rounded-full border border-white/15 bg-[#090B0E] shadow-xl"
              >
                <div className="absolute inset-[34%] rounded-full border border-[#C8AE7D]/50 bg-[#172338]" />
              </div>
              <div
                className="relative z-10 me-8 flex h-[76%] aspect-square flex-col justify-between rounded-md border p-3.5 shadow-2xl"
                style={{ backgroundColor: pal.surface, borderColor: 'rgba(121,168,216,0.35)' }}
              >
                <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
                <div>
                  <h4 className="text-xs font-extrabold sm:text-sm">{headline}</h4>
                  <p className="mt-0.5 text-[9.5px]" style={{ color: pal.muted }}>{subline}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[8.5px]" style={{ color: pal.muted }}>{item.code}</span>
                  <LogoAnchor item={item} />
                </div>
              </div>
            </div>
          );
        }

        return (
          <div
            className="relative grid h-full w-full grid-cols-12 gap-2.5 p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="col-span-6 overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: pal.surface }}>
              {item.photoSrc ? (
                <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
              ) : (
                <div className="flex h-full flex-col justify-between p-3">
                  <LogoAnchor item={item} />
                  <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.accent }}>{item.artworkTag}</span>
                </div>
              )}
            </div>
            <div
              className="col-span-6 flex flex-col justify-between rounded-lg border p-3"
              style={{ backgroundColor: pal.surface, borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.12)' }}
            >
              <div className="flex items-center justify-between">
                <span dir="ltr" className="font-mono-tech text-[8.5px]" style={{ color: pal.accent }}>{item.code}</span>
                {item.photoSrc && <LogoAnchor item={item} />}
              </div>
              <div>
                <h4 className="text-xs font-extrabold leading-snug">{headline}</h4>
                <p className="mt-1 line-clamp-2 text-[9.5px]" style={{ color: pal.muted }}>{subline}</p>
              </div>
              <div className="space-y-1 opacity-40">
                <div className="h-1 w-full rounded-full bg-current" />
                <div className="h-1 w-3/4 rounded-full bg-current" />
              </div>
            </div>
          </div>
        );
      }

      case 'G8_merch': {
        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div
              className="flex h-full w-[76%] flex-col items-center justify-between rounded-2xl border p-4 text-center shadow-sm"
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.28)' : 'rgba(24,29,26,0.14)',
              }}
            >
              <span dir="ltr" className="font-mono-tech text-[9px] tracking-[0.18em]" style={{ color: pal.accent }}>
                {item.artworkTag}
              </span>
              <div className="flex flex-col items-center gap-2">
                <LogoAnchor item={item} overridePlacement="center-seal" />
                <h4 className="text-xs font-extrabold tracking-wide">{headline}</h4>
              </div>
              <p className="text-[9.5px]" style={{ color: pal.muted }}>{subline}</p>
            </div>
          </div>
        );
      }

      case 'G9_brandboard': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.12)' }}>
              <span dir="ltr" className="font-mono-tech text-[9px] font-bold tracking-[0.18em]" style={{ color: pal.accent }}>
                {item.artworkTag}
              </span>
              <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.muted }}>
                {item.code}
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 items-center gap-3 py-2">
              <div className="col-span-7 space-y-2">
                <h4 className="text-xs font-extrabold sm:text-sm">{headline}</h4>
                <p className="text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>{subline}</p>
                {/* Swatch calibration bar */}
                <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                  <span className="h-4 w-4 rounded-sm border border-black/15" style={{ backgroundColor: pal.bg }} />
                  <span className="h-4 w-4 rounded-sm border border-black/15" style={{ backgroundColor: pal.surface }} />
                  <span className="h-4 w-4 rounded-sm border border-black/15" style={{ backgroundColor: pal.accent }} />
                  <span className="h-4 w-4 rounded-sm border border-black/15" style={{ backgroundColor: pal.ink }} />
                </div>
              </div>
              <div className="col-span-5 flex justify-end">
                <LogoAnchor item={item} />
              </div>
            </div>

            <div className="flex items-center justify-between text-[8.5px]" style={{ color: pal.muted }}>
              <span>BASLUNE BRAND STANDARD</span>
              <span>1:1 PROPORTION LOCKED</span>
            </div>
          </div>
        );
      }

      case 'G10_keynote': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="flex items-center justify-between">
              <span dir="ltr" className="font-mono-tech text-[9px] tracking-[0.18em]" style={{ color: pal.accent }}>
                {item.artworkTag}
              </span>
              {item.logoPlacement.startsWith('top') && <LogoAnchor item={item} />}
            </div>

            <div className="my-auto max-w-[85%]">
              <div className="mb-2 h-0.5 w-10" style={{ backgroundColor: pal.accent }} />
              <h4 className="text-sm font-extrabold leading-snug sm:text-base">{headline}</h4>
              <p className="mt-1 text-[10px] sm:text-xs" style={{ color: pal.muted }}>{subline}</p>
            </div>

            <div className="flex items-center justify-between border-t pt-2" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.12)' }}>
              <span dir="ltr" className="font-mono-tech text-[8.5px]" style={{ color: pal.muted }}>{item.code} · 16:9</span>
              {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      /* =====================================================================
         SOCIAL MEDIA DESIGN ARCHETYPES (S1 – S10)
         ===================================================================== */
      case 'S1_lookbook': {
        return (
          <div className="relative h-full w-full overflow-hidden">
            <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/45" />
            <div className="relative z-10 flex h-full flex-col justify-between p-3 sm:p-4">
              <HeaderCornerRow item={item} textColor="#FAF6EE" mutedColor="#D4CEC2" />
              <div
                className="flex items-center justify-between gap-2.5 rounded-xl border p-2.5 backdrop-blur-xs"
                style={{
                  backgroundColor: pal.dark ? 'rgba(18,20,23,0.88)' : 'rgba(252,249,242,0.92)',
                  borderColor: pal.dark ? 'rgba(200,174,125,0.3)' : 'rgba(24,29,26,0.12)',
                  color: pal.ink,
                }}
              >
                <div className="min-w-0">
                  <h4 className="truncate text-xs font-extrabold sm:text-sm">{headline}</h4>
                  <p className="mt-0.5 truncate text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>{subline}</p>
                </div>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }

      case 'S2_vignette': {
        return (
          <div className="relative h-full w-full overflow-hidden">
            <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-black/55" />
            <div
              className="relative z-10 m-2.5 flex h-[calc(100%-20px)] flex-col justify-between border p-3 text-[#FAF6EE]"
              style={{ borderColor: 'rgba(200,174,125,0.45)' }}
            >
              <HeaderCornerRow item={item} textColor="#EFE5CE" mutedColor="#D4CBB8" />
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold leading-snug sm:text-sm">{headline}</h4>
                  <p className="mt-0.5 line-clamp-1 text-[9.5px] text-[#DED8CA]">{subline}</p>
                </div>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }

      case 'S3_typographic': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="flex items-center justify-between">
              {item.logoPlacement.startsWith('top') ? (
                <LogoAnchor item={item} />
              ) : (
                <span dir="ltr" className="font-mono-tech text-[9px] font-bold tracking-[0.16em]" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
              )}
              <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.muted }}>{item.code}</span>
            </div>

            <div className="my-auto py-2">
              <h4
                className={`font-extrabold ${
                  isEnglish ? 'text-base sm:text-xl tracking-tight' : 'text-base sm:text-lg leading-snug'
                }`}
                style={{ color: pal.accent }}
              >
                {headline}
              </h4>
              <p className="mt-1.5 text-[10px] sm:text-xs" style={{ color: pal.ink }}>
                {subline}
              </p>
            </div>

            <div className="flex items-center justify-between border-t pt-2" style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.12)' : 'rgba(24,29,26,0.12)' }}>
              <span dir="ltr" className="font-mono-tech text-[8.5px]" style={{ color: pal.muted }}>{item.formatSpec}</span>
              {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      case 'S4_story': {
        const hasPhoto = Boolean(item.photoSrc);
        return (
          <div
            className="relative flex h-full w-full items-center justify-center p-2.5 sm:p-3"
            style={{ backgroundColor: pal.bg }}
          >
            {/* 9:16 Vertical Phone Story Frame inside Card */}
            <div
              className="relative flex h-full w-[58%] flex-col justify-between overflow-hidden rounded-2xl border shadow-lg"
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.35)' : 'rgba(24,29,26,0.18)',
                color: pal.ink,
              }}
            >
              {hasPhoto && (
                <>
                  <div className="absolute inset-0">
                    <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
                  </div>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-black/65" />
                </>
              )}

              {/* Story progress indicators */}
              <div className="relative z-10 p-2.5">
                <div className="mb-2 grid grid-cols-3 gap-1" aria-hidden="true">
                  <span className="h-0.5 rounded-full bg-white" />
                  <span className="h-0.5 rounded-full bg-white/40" />
                  <span className="h-0.5 rounded-full bg-white/40" />
                </div>
                <div className="flex items-center justify-between">
                  <LogoAnchor item={item} />
                  <span dir="ltr" className="font-mono-tech text-[8px] text-[#EFE5CE]">9:16</span>
                </div>
              </div>

              <div className="relative z-10 p-2.5 text-center" style={{ color: hasPhoto ? '#FAF6EE' : pal.ink }}>
                <h4 className="text-[11px] font-extrabold leading-tight sm:text-xs">{headline}</h4>
                <p className="mt-0.5 line-clamp-1 text-[9px] opacity-80">{subline}</p>
                <div
                  className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[8.5px] font-bold"
                  style={{ backgroundColor: pal.accent, color: '#111513' }}
                >
                  <span>{item.artworkTag}</span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'S5_telemetry': {
        return (
          <div className="relative h-full w-full overflow-hidden">
            <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1014]/92 via-black/25 to-[#0D1014]/75" />
            <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-[#FAF6EE] sm:p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-2">
                {item.logoPlacement.startsWith('top') ? (
                  <LogoAnchor item={item} />
                ) : (
                  <span dir="ltr" className="font-mono-tech text-[9px] font-semibold text-[#C8AE7D]">
                    {item.artworkTag}
                  </span>
                )}
                <span dir="ltr" className="font-mono-tech text-[9px] text-[#C8AE7D]">
                  {item.code}
                </span>
              </div>

              <div className="flex items-end justify-between gap-2 border-t border-white/15 pt-2">
                <div className="min-w-0">
                  <h4 className="truncate text-xs font-extrabold sm:text-sm">{headline}</h4>
                  <p className="mt-0.5 truncate text-[9.5px] text-[#CBD0D8]">{subline}</p>
                </div>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }

      case 'S6_carousel': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {item.logoPlacement.startsWith('top') && <LogoAnchor item={item} />}
                <span dir="ltr" className="font-mono-tech text-[9px] font-bold" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4" style={{ color: pal.accent }} aria-hidden="true" />
            </div>

            <div
              className="my-auto rounded-xl border p-3 sm:p-3.5"
              style={{
                backgroundColor: pal.surface,
                borderColor: pal.dark ? 'rgba(200,174,125,0.28)' : 'rgba(24,29,26,0.12)',
              }}
            >
              <h4 className="text-xs font-extrabold leading-snug sm:text-sm">{headline}</h4>
              <p className="mt-1 text-[9.5px] sm:text-[10.5px]" style={{ color: pal.muted }}>{subline}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: pal.accent }} />
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30" />
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30" />
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30" />
              </div>
              {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      case 'S7_split': {
        return (
          <div
            className="grid h-full w-full grid-cols-12 overflow-hidden"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="col-span-6 h-full overflow-hidden">
              <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
            </div>
            <div className="col-span-6 flex flex-col justify-between p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <span dir="ltr" className="font-mono-tech text-[8.5px] font-semibold" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
                {item.logoPlacement.startsWith('top') && <LogoAnchor item={item} />}
              </div>
              <div>
                <h4 className="text-xs font-extrabold leading-snug">{headline}</h4>
                <p className="mt-1 line-clamp-2 text-[9.5px]" style={{ color: pal.muted }}>{subline}</p>
              </div>
              <div className="flex items-center justify-between">
                <span dir="ltr" className="font-mono-tech text-[8.5px]" style={{ color: pal.muted }}>{item.code}</span>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }

      case 'S8_quote': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between p-4 text-center sm:p-5"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            <div className="flex items-center justify-between">
              {item.logoPlacement.startsWith('top') ? (
                <LogoAnchor item={item} />
              ) : (
                <span className="font-serif text-2xl leading-none" style={{ color: pal.accent }} aria-hidden="true">“</span>
              )}
              <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.muted }}>{item.artworkTag}</span>
            </div>

            <div className="my-auto px-2">
              <h4 className="font-serif-accent text-sm font-semibold leading-relaxed sm:text-base">
                {headline}
              </h4>
              <p className="mt-1.5 text-[9.5px]" style={{ color: pal.accent }}>
                {subline}
              </p>
            </div>

            <div className="flex justify-center">
              {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
            </div>
          </div>
        );
      }

      case 'S9_event': {
        const hasPhoto = Boolean(item.photoSrc);
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3.5 sm:p-4"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            {hasPhoto && (
              <>
                <div className="absolute inset-0">
                  <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.bg} />
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/62" />
              </>
            )}

            <div
              className="relative z-10 flex h-full flex-col justify-between rounded-xl border p-3"
              style={{
                borderColor: hasPhoto ? 'rgba(200,174,125,0.45)' : 'rgba(24,29,26,0.16)',
                backgroundColor: hasPhoto ? 'rgba(17,21,19,0.55)' : pal.surface,
                color: hasPhoto ? '#FAF6EE' : pal.ink,
              }}
            >
              <HeaderCornerRow
                item={item}
                textColor={hasPhoto ? '#C8AE7D' : pal.accent}
                mutedColor={hasPhoto ? '#D4CEC2' : pal.muted}
              />

              <div>
                <h4 className="text-xs font-extrabold leading-snug sm:text-sm">{headline}</h4>
                <p className="mt-1 text-[9.5px] sm:text-[10.5px]" style={{ color: hasPhoto ? '#D8D3C8' : pal.muted }}>
                  {subline}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-current/15 pt-2 text-[9px]">
                <span className="font-mono-tech">{item.code}</span>
                {item.logoPlacement.startsWith('bottom') ? (
                  <LogoAnchor item={item} />
                ) : (
                  <span className="font-semibold" style={{ color: hasPhoto ? '#C8AE7D' : pal.accent }}>
                    {item.artworkTag}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      }

      case 'S10_mosaic':
      default: {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3 sm:p-3.5"
            style={{ backgroundColor: pal.bg, color: pal.ink }}
          >
            {/* Top Bar with Official Logo */}
            <div className="flex items-center justify-between gap-2 pb-2">
              {item.logoPlacement.startsWith('top') ? (
                <LogoAnchor item={item} />
              ) : (
                <span dir="ltr" className="font-mono-tech text-[9px] font-bold" style={{ color: pal.accent }}>
                  {item.artworkTag}
                </span>
              )}
              <span dir="ltr" className="font-mono-tech text-[9px]" style={{ color: pal.muted }}>
                {item.code}
              </span>
            </div>

            {/* Framed Photography Mosaic Panel */}
            <div className="grid flex-1 grid-cols-12 gap-2 overflow-hidden">
              <div className="col-span-7 overflow-hidden rounded-lg border border-black/10">
                <SafeArtworkPhoto src={item.photoSrc} alt={title} fallbackBg={pal.surface} />
              </div>
              <div
                className="col-span-5 flex flex-col justify-between rounded-lg border p-2.5"
                style={{
                  backgroundColor: pal.surface,
                  borderColor: pal.dark ? 'rgba(200,174,125,0.28)' : 'rgba(24,29,26,0.12)',
                }}
              >
                <h4 className="text-[11px] font-extrabold leading-snug sm:text-xs">{headline}</h4>
                <p className="line-clamp-2 text-[9px]" style={{ color: pal.muted }}>{subline}</p>
                {item.logoPlacement.startsWith('bottom') && <LogoAnchor item={item} />}
              </div>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div
      dir={isEnglish ? 'ltr' : 'rtl'}
      className={`group relative w-full overflow-hidden rounded-2xl border select-none ${aspectClass}`}
      style={{
        borderColor: pal.dark ? 'rgba(142,179,152,0.24)' : 'var(--border-hairline)',
      }}
    >
      {renderInner()}
    </div>
  );
}
