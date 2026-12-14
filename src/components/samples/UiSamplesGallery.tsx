import { useState } from 'react';
import { ArrowUpRight, Maximize2, Monitor, Smartphone } from 'lucide-react';
import { UiIndustryId, UiSampleItem } from '../../data/samples/types';
import realEstateShowcaseImg from '../../assets/images/real_estate_showcase_1796743900586.jpg';
import cosmeticsSampleImg from '../../assets/images/sample_social_cosmetics_1796746103272.jpg';
import restaurantSampleImg from '../../assets/images/sample_social_restaurant_1796746102233.jpg';
import luxurySampleImg from '../../assets/images/sample_social_luxury_1796747148278.jpg';
import techSampleImg from '../../assets/images/sample_social_technology_1796746104325.jpg';
import healthcareSampleImg from '../../assets/images/sample_social_healthcare_1796747146283.jpg';
import educationSampleImg from '../../assets/images/sample_social_education_1796747148135.jpg';
import fashionSampleImg from '../../assets/images/sample_social_fashion_1796746104161.jpg';

export const UI_PHOTO_MAP: Partial<Record<UiIndustryId, string>> = {
  realestate: realEstateShowcaseImg,
  skincare: cosmeticsSampleImg,
  hospitality: restaurantSampleImg,
  architecture: fashionSampleImg,
  horology: luxurySampleImg,
  academy: educationSampleImg,
  clinic: healthcareSampleImg,
  audio: techSampleImg,
};

function SafeUiThumb({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-[#181A1F]`}
        aria-label={alt}
      >
        <span className="font-mono-tech text-[10px] text-[#C2A678]">UI PREVIEW</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface UiThemeConfig {
  dark: boolean;
  chromeBg: string;
  chromeText: string;
  bodyBg: string;
  accent: string;
  textPrimary: string;
  textMuted: string;
  cardBg: string;
  phoneBorder: string;
}

export const UI_THEME_MAP: Record<UiIndustryId, UiThemeConfig> = {
  corporate: {
    dark: true,
    chromeBg: '#14171B',
    chromeText: '#9CA3AF',
    bodyBg: '#111316',
    accent: '#C2A678',
    textPrimary: '#FAF7F1',
    textMuted: '#A3ABB5',
    cardBg: 'rgba(255,255,255,0.04)',
    phoneBorder: '#2C313A',
  },
  realestate: {
    dark: false,
    chromeBg: '#EFECE5',
    chromeText: '#565D66',
    bodyBg: '#FAF8F4',
    accent: '#8F7347',
    textPrimary: '#111315',
    textMuted: '#4A5058',
    cardBg: '#FFFFFF',
    phoneBorder: '#CFC8BA',
  },
  skincare: {
    dark: false,
    chromeBg: '#F4EFE6',
    chromeText: '#6A6256',
    bodyBg: '#FBF7F0',
    accent: '#8F7347',
    textPrimary: '#1C1915',
    textMuted: '#5C554B',
    cardBg: '#FFFFFF',
    phoneBorder: '#D5CBB8',
  },
  fintech: {
    dark: true,
    chromeBg: '#10151C',
    chromeText: '#94A3B8',
    bodyBg: '#0B1017',
    accent: '#C2A678',
    textPrimary: '#F1F5F9',
    textMuted: '#94A3B8',
    cardBg: '#151D29',
    phoneBorder: '#253142',
  },
  hospitality: {
    dark: true,
    chromeBg: '#191412',
    chromeText: '#B7AEA6',
    bodyBg: '#14100E',
    accent: '#C2A678',
    textPrimary: '#F8F2EC',
    textMuted: '#C5BAB0',
    cardBg: 'rgba(194,166,120,0.08)',
    phoneBorder: '#3C302A',
  },
  architecture: {
    dark: false,
    chromeBg: '#E7E4DC',
    chromeText: '#524F49',
    bodyBg: '#F4F2EC',
    accent: '#7A6342',
    textPrimary: '#151412',
    textMuted: '#55514A',
    cardBg: '#ECE9E1',
    phoneBorder: '#B9B4A9',
  },
  horology: {
    dark: true,
    chromeBg: '#0D0E10',
    chromeText: '#A89F91',
    bodyBg: '#090A0C',
    accent: '#C2A678',
    textPrimary: '#FAF7F1',
    textMuted: '#AFA79A',
    cardBg: '#14161A',
    phoneBorder: '#342D22',
  },
  academy: {
    dark: false,
    chromeBg: '#EBF0F5',
    chromeText: '#475569',
    bodyBg: '#F8FAFC',
    accent: '#3B5978',
    textPrimary: '#0F172A',
    textMuted: '#475569',
    cardBg: '#FFFFFF',
    phoneBorder: '#CBD5E1',
  },
  clinic: {
    dark: false,
    chromeBg: '#EBF1EE',
    chromeText: '#4A5D57',
    bodyBg: '#F7FAF9',
    accent: '#2B6257',
    textPrimary: '#122420',
    textMuted: '#4B635D',
    cardBg: '#FFFFFF',
    phoneBorder: '#C0D1CB',
  },
  audio: {
    dark: true,
    chromeBg: '#141619',
    chromeText: '#9CA3AF',
    bodyBg: '#0E1012',
    accent: '#C2A678',
    textPrimary: '#F3F4F6',
    textMuted: '#9CA3AF',
    cardBg: '#181B1F',
    phoneBorder: '#2D3138',
  },
};

export function renderDesktopBody(item: UiSampleItem, cfg: UiThemeConfig) {
  const thumb = UI_PHOTO_MAP[item.id];

  /* Layout A: Fintech SaaS Dashboard Workspace (Sidebar + Telemetry Chart Strip) */
  if (item.id === 'fintech') {
    return (
      <div className="p-4 sm:p-5" style={{ backgroundColor: cfg.bodyBg, color: cfg.textPrimary }}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="hidden rounded border border-white/10 p-3 sm:col-span-3 sm:block" style={{ backgroundColor: cfg.cardBg }}>
            <span dir="ltr" className="font-mono-tech text-[10px] font-bold tracking-[0.16em] text-[#C2A678] [unicode-bidi:isolate]">
              {item.brand}
            </span>
            <ul className="mt-3 space-y-1.5 text-[10.5px]" style={{ color: cfg.textMuted }}>
              {item.navItems.map((n, i) => (
                <li key={i} className={i === 0 ? 'font-semibold text-white' : ''}>
                  • {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono-tech text-[10px]" style={{ color: cfg.accent }}>{item.heroKicker}</p>
                <h5 className="mt-1 text-base font-semibold">{item.heroHeadline}</h5>
              </div>
              <span className="rounded border border-[#C2A678]/60 bg-[#C2A678]/15 px-3 py-1 text-[10.5px] font-semibold text-[#EFE6D5]">
                {item.cta}
              </span>
            </div>
            <p className="mt-1.5 text-[11px]" style={{ color: cfg.textMuted }}>{item.heroSub}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {item.metrics.map((m, idx) => (
                <div key={idx} className="rounded border border-white/10 p-2.5" style={{ backgroundColor: cfg.cardBg }}>
                  <p className="text-[9.5px]" style={{ color: cfg.textMuted }}>{m.label}</p>
                  <p dir="ltr" className="mt-0.5 font-mono-tech text-xs font-semibold [unicode-bidi:isolate]" style={{ color: cfg.accent }}>
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
            {/* Simulated CSS Telemetry Histogram */}
            <div className="mt-3 flex h-10 items-end gap-1.5 rounded border border-white/10 px-3 py-2" style={{ backgroundColor: cfg.cardBg }} aria-hidden="true">
              {[42, 65, 52, 78, 60, 88, 72, 95, 80, 92].map((h, i) => (
                <span key={i} className="flex-1 rounded-t bg-[#C2A678]/70" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Layout B: Split Photography Hero (Real Estate, Skincare, Architecture, Horology, Audio) */
  if (thumb) {
    const reverseOrder = item.id === 'skincare' || item.id === 'horology';
    return (
      <div className="p-5 sm:p-6" style={{ backgroundColor: cfg.bodyBg, color: cfg.textPrimary }}>
        <div
          className="flex items-center justify-between border-b pb-3"
          style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'rgba(17,19,21,0.1)' }}
        >
          <span dir="ltr" className="font-mono-tech text-[10.5px] font-semibold tracking-[0.2em] [unicode-bidi:isolate]">
            {item.brand}
          </span>
          <div className="hidden items-center gap-4 text-[10.5px] sm:flex" style={{ color: cfg.textMuted }}>
            {item.navItems.map((n, i) => <span key={i}>{n}</span>)}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
          <div className={`sm:col-span-7 ${reverseOrder ? 'sm:order-2' : ''}`}>
            <p className="text-[10.5px] font-semibold" style={{ color: cfg.accent }}>
              {item.heroKicker}
            </p>
            <h5 className="mt-1.5 text-base font-semibold leading-snug sm:text-lg">
              {item.heroHeadline}
            </h5>
            <p className="mt-2 text-[11.5px] leading-relaxed" style={{ color: cfg.textMuted }}>
              {item.heroSub}
            </p>
            <div
              className="mt-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-medium"
              style={{
                backgroundColor: cfg.dark ? 'rgba(194,166,120,0.16)' : '#111315',
                color: cfg.dark ? '#EFE6D5' : '#FAF7F1',
                border: cfg.dark ? '1px solid rgba(194,166,120,0.65)' : 'none',
              }}
            >
              <span>{item.cta}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </div>
          </div>

          <div className={`overflow-hidden rounded border sm:col-span-5 ${reverseOrder ? 'sm:order-1' : ''}`} style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.12)' : 'rgba(17,19,21,0.1)' }}>
            <SafeUiThumb src={thumb} alt={item.title} className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>

        <div
          className="mt-5 grid grid-cols-3 gap-2 border-t pt-3.5"
          style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'rgba(17,19,21,0.1)' }}
        >
          {item.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded border px-2.5 py-2"
              style={{
                backgroundColor: cfg.cardBg,
                borderColor: cfg.dark ? 'rgba(255,255,255,0.08)' : 'rgba(17,19,21,0.08)',
              }}
            >
              <p className="text-[10px]" style={{ color: cfg.textMuted }}>{m.label}</p>
              <p dir="ltr" className="mt-0.5 font-mono-tech text-xs font-semibold [unicode-bidi:isolate]">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* Layout C: Executive Hero Editorial (Corporate) */
  return (
    <div className="p-5 sm:p-6" style={{ backgroundColor: cfg.bodyBg, color: cfg.textPrimary }}>
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span dir="ltr" className="font-mono-tech text-[10.5px] font-semibold tracking-[0.2em] [unicode-bidi:isolate]" style={{ color: cfg.accent }}>
          {item.brand}
        </span>
        <div className="hidden items-center gap-4 text-[10.5px] sm:flex" style={{ color: cfg.textMuted }}>
          {item.navItems.map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>
      <div className="mt-6 max-w-lg">
        <p className="text-[10.5px] font-medium" style={{ color: cfg.accent }}>{item.heroKicker}</p>
        <h5 className="mt-2 text-base font-semibold leading-snug sm:text-xl">{item.heroHeadline}</h5>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: cfg.textMuted }}>{item.heroSub}</p>
        <div className="mt-4 inline-flex items-center gap-2 border border-[#C2A678]/70 bg-[#C2A678]/15 px-3.5 py-1.5 text-[11px] font-semibold text-[#EFE6D5]">
          <span>{item.cta}</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
        {item.metrics.map((m, idx) => (
          <div key={idx}>
            <p dir="ltr" className="font-mono-tech text-sm font-semibold sm:text-base [unicode-bidi:isolate]" style={{ color: cfg.accent }}>
              {m.value}
            </p>
            <p className="mt-0.5 text-[10px] leading-snug" style={{ color: cfg.textMuted }}>{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function renderMobileBody(item: UiSampleItem, cfg: UiThemeConfig) {
  const thumb = UI_PHOTO_MAP[item.id];
  return (
    <div className="p-4" style={{ color: cfg.textPrimary }}>
      <div
        className="flex items-center justify-between border-b pb-2"
        style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'rgba(17,19,21,0.1)' }}
      >
        <span dir="ltr" className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] [unicode-bidi:isolate]" style={{ color: cfg.accent }}>
          {item.brand.split(' ')[0]}
        </span>
        <span aria-hidden="true" className="flex flex-col gap-1">
          <span className="h-px w-3.5" style={{ backgroundColor: cfg.textPrimary }} />
          <span className="h-px w-3.5" style={{ backgroundColor: cfg.textPrimary }} />
        </span>
      </div>

      {thumb && (
        <div className="mt-2.5 overflow-hidden rounded border" style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'rgba(17,19,21,0.1)' }}>
          <SafeUiThumb src={thumb} alt={item.title} className="aspect-[16/10] w-full object-cover" />
        </div>
      )}

      <p className="mt-2.5 text-[9.5px] font-medium" style={{ color: cfg.accent }}>
        {item.heroKicker}
      </p>
      <h5 className="mt-1 text-xs font-semibold leading-snug">{item.heroHeadline}</h5>

      <div
        className="mt-3 flex items-center justify-center py-1.5 text-[10px] font-medium"
        style={{
          backgroundColor: cfg.dark ? 'rgba(194,166,120,0.16)' : '#111315',
          color: cfg.dark ? '#EFE6D5' : '#FAF7F1',
          border: cfg.dark ? '1px solid rgba(194,166,120,0.6)' : 'none',
        }}
      >
        {item.cta}
      </div>

      <div
        className="mt-3 grid grid-cols-2 gap-2 border-t pt-2.5"
        style={{ borderColor: cfg.dark ? 'rgba(255,255,255,0.1)' : 'rgba(17,19,21,0.1)' }}
      >
        {item.metrics.slice(0, 2).map((m, idx) => (
          <div key={idx}>
            <p dir="ltr" className="font-mono-tech text-[11px] font-semibold [unicode-bidi:isolate]" style={{ color: cfg.accent }}>
              {m.value}
            </p>
            <p className="text-[9px]" style={{ color: cfg.textMuted }}>{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface UiSamplesGalleryProps {
  items: UiSampleItem[];
  conceptBadge: string;
  uiOnlyBanner: string;
  desktopLabel: string;
  mobileLabel: string;
  isEnglish: boolean;
  inspectLabel?: string;
  onInspect?: (item: UiSampleItem) => void;
}

export function UiSamplesGallery({
  items,
  conceptBadge,
  uiOnlyBanner,
  desktopLabel,
  mobileLabel,
  isEnglish,
  inspectLabel,
  onInspect,
}: UiSamplesGalleryProps) {
  return (
    <div className="space-y-6">
      {/* Mandatory UI-Design-Only Clarity Notice */}
      <div
        className="rounded-md border px-4 py-3 text-xs font-medium sm:text-[13px]"
        style={{
          borderColor: 'var(--border-champagne)',
          backgroundColor: 'var(--accent-champagne-wash)',
          color: 'var(--ink-primary)',
        }}
      >
        {uiOnlyBanner}
      </div>

      <div className="space-y-8">
        {items.map((uiPreview) => {
          const cfg = UI_THEME_MAP[uiPreview.id];

          return (
            <article
              key={uiPreview.id}
              className="studio-card rounded-2xl border p-4 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              {/* Header */}
              <div
                className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      dir="ltr"
                      className="font-mono-tech tabular-nums text-[11px] font-semibold [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      #{uiPreview.index}
                    </span>
                    <h4
                      className={`text-base font-semibold sm:text-lg ${
                        isEnglish ? 'tracking-[-0.015em]' : ''
                      }`}
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {uiPreview.title}
                    </h4>
                  </div>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {uiPreview.subtitle}
                  </p>
                </div>

                <span
                  className="inline-flex w-fit shrink-0 items-center rounded border px-2.5 py-1 text-[10.5px] font-medium"
                  style={{
                    borderColor: 'var(--border-accent)',
                    backgroundColor: 'var(--accent-sage-wash)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {conceptBadge}
                </span>
              </div>

              {/* Dual Viewport Showcase: Desktop + Mobile */}
              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-8">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{desktopLabel}</span>
                  </div>

                  <div
                    className="overflow-hidden rounded-xl border shadow-sm"
                    style={{
                      borderColor: cfg.dark
                        ? 'rgba(142, 179, 152, 0.24)'
                        : 'rgba(24, 29, 26, 0.14)',
                    }}
                  >
                    <div
                      dir="ltr"
                      className="flex items-center justify-between border-b px-3.5 py-2 [unicode-bidi:isolate]"
                      style={{
                        backgroundColor: cfg.chromeBg,
                        borderColor: cfg.dark ? 'rgba(255,255,255,0.08)' : 'rgba(17,19,21,0.1)',
                      }}
                    >
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#8EB398]/75" />
                        <span className="h-2 w-2 rounded-full bg-[#9BA3AE]/40" />
                        <span className="h-2 w-2 rounded-full bg-[#9BA3AE]/40" />
                      </div>
                      <span className="font-mono-tech text-[10px]" style={{ color: cfg.chromeText }}>
                        {uiPreview.domain}
                      </span>
                      <span className="w-8" aria-hidden="true" />
                    </div>

                    {renderDesktopBody(uiPreview, cfg)}
                  </div>
                </div>

                {/* Mobile Frame */}
                <div className="mx-auto w-full max-w-[260px] lg:col-span-4 lg:max-w-none">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{mobileLabel}</span>
                  </div>

                  <div
                    className="overflow-hidden rounded-[22px] border-[3px] shadow-sm"
                    style={{
                      borderColor: cfg.phoneBorder,
                      backgroundColor: cfg.bodyBg,
                    }}
                  >
                    <div className="flex justify-center pt-2 pb-1">
                      <span
                        aria-hidden="true"
                        className="h-1 w-12 rounded-full"
                        style={{
                          backgroundColor: cfg.dark ? 'rgba(255,255,255,0.18)' : 'rgba(17,19,21,0.18)',
                        }}
                      />
                    </div>
                    {renderMobileBody(uiPreview, cfg)}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className={`text-xs ${isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'}`}
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {uiPreview.captionNote}
                </p>

                {onInspect && inspectLabel && (
                  <button
                    type="button"
                    onClick={() => onInspect(uiPreview)}
                    className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-[11px] font-semibold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                    style={{
                      borderColor: 'var(--border-champagne)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{inspectLabel}</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
