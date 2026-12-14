import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SiteContent, SiteLanguage } from '../data/siteContent';
import { CV_SAMPLES } from '../data/samples/cvSamples';
import { UI_SAMPLES } from '../data/samples/uiSamples';
import { CONTENT_SAMPLES } from '../data/samples/contentSamples';
import {
  PORTFOLIO_100_COPY,
  PORTFOLIO_GRAPHIC_50,
  PORTFOLIO_SOCIAL_50,
  Portfolio100DesignItem,
} from '../data/samples/portfolio100Data';
import { SampleServiceCategory } from '../data/samples/sampleMetadata';
import {
  ContentSampleItem,
  CvLayoutStyle,
  CvSampleItem,
  UiSampleItem,
} from '../data/samples/types';
import { UI_PHOTO_MAP, UI_THEME_MAP } from './samples/UiSamplesGallery';
import { BeforeAfterGallery } from './samples/BeforeAfterGallery';
import { Portfolio100Artwork } from './samples/Portfolio100Renderer';
import { Portfolio100Modal } from './samples/Portfolio100Modal';
import { CollectionFilterTab } from './samples/Portfolio100Gallery';

export type ShowcaseTabId = 'graphic' | 'social100' | 'cv' | 'ui' | 'content';

interface BeforeAfterShowcaseSectionProps {
  pricingCopy: SiteContent['pricing'];
  language: SiteLanguage;
  onOpenAllSamples: (initialTab?: 'portfolio100' | 'concepts40', initial100Filter?: CollectionFilterTab) => void;
  onRequestSimilarDesign?: (prefillNote: string) => void;
}

const SHOWCASE_COPY: Record<
  SiteLanguage,
  {
    heading: string;
    allSamplesCta: string;
    graphicTab: string;
    social100Tab: string;
    prevAria: string;
    nextAria: string;
  }
> = {
  ku: {
    heading: 'نموونەی دیزاینەکانمان',
    allSamplesCta: 'بینینی هەموو ١٠٠+ نموونەکان',
    graphicTab: '٥٠ دیزاینی گرافیک',
    social100Tab: '٥٠ دیزاینی سۆشیال میدیا',
    prevAria: 'پێشوو',
    nextAria: 'داهاتوو',
  },
  en: {
    heading: 'Our Design Samples',
    allSamplesCta: 'View All 100+ Samples',
    graphicTab: '50 Graphic Design',
    social100Tab: '50 Social Media',
    prevAria: 'Previous samples',
    nextAria: 'Next samples',
  },
  ar: {
    heading: 'نماذج تصميماتنا',
    allSamplesCta: 'عرض جميع التصاميم (+١٠٠)',
    graphicTab: '٥٠ تصميم جرافيك',
    social100Tab: '٥٠ سوشيال ميديا',
    prevAria: 'السابق',
    nextAria: 'التالي',
  },
};

const CV_PALETTES: Record<
  CvLayoutStyle,
  { bg: string; accent: string; ink: string; sidebar?: string; dark?: boolean }
> = {
  minimal: { bg: '#FAF7F1', accent: '#4B6B55', ink: '#181D1A' },
  executive: { bg: '#FDFCF8', accent: '#8EB398', ink: '#181D1A', sidebar: '#151E19' },
  modern: { bg: '#F7F5EE', accent: '#385442', ink: '#181D1A', sidebar: '#E3EBE4' },
  creative: { bg: '#F2EEE4', accent: '#4B6B55', ink: '#181D1A', sidebar: '#D7E3DA' },
  corporate: { bg: '#FDFCF8', accent: '#35503F', ink: '#181D1A', sidebar: '#1E2A23' },
  academic: { bg: '#FDFCF8', accent: '#35503F', ink: '#181D1A' },
  ats: { bg: '#FFFFFF', accent: '#4B6B55', ink: '#181D1A' },
  graduate: { bg: '#FAF7F1', accent: '#7A9A84', ink: '#181D1A' },
  technical: { bg: '#111614', accent: '#8EB398', ink: '#F2EFE7', dark: true },
  elegant: { bg: '#EFECE3', accent: '#385442', ink: '#181D1A', sidebar: '#181D1A' },
};

const CONTENT_PALETTES = [
  { bg: '#181D1A', card: '#222A25', accent: '#8EB398', ink: '#F7F5EE' },
  { bg: '#F2EEE4', card: '#FDFCF8', accent: '#4B6B55', ink: '#181D1A' },
  { bg: '#E3EBE4', card: '#FAF7F1', accent: '#35503F', ink: '#181D1A' },
  { bg: '#151E19', card: '#1E2A23', accent: '#B3D1BB', ink: '#F2EFE7' },
  { bg: '#EFECE3', card: '#FAF7F1', accent: '#4B6B55', ink: '#181D1A' },
];

function CleanCvPreview({ cv }: { cv: CvSampleItem }) {
  const pal = CV_PALETTES[cv.id] ?? CV_PALETTES.minimal;
  const mutedInk = pal.dark ? 'rgba(242,239,231,0.38)' : 'rgba(24,29,26,0.28)';

  return (
    <div
      dir="ltr"
      className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      style={{
        backgroundColor: pal.bg,
        borderColor: pal.dark ? 'rgba(142,179,152,0.25)' : 'var(--border-hairline)',
      }}
    >
      <div
        className="flex items-center justify-between border-b pb-3"
        style={{ borderColor: pal.dark ? 'rgba(255,255,255,0.1)' : 'rgba(24,29,26,0.1)' }}
      >
        <div className="space-y-1.5">
          <div className="h-2.5 w-24 rounded-sm" style={{ backgroundColor: pal.ink }} />
          <div className="h-1.5 w-16 rounded-sm" style={{ backgroundColor: pal.accent }} />
        </div>
        <span
          className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: pal.accent }}
        >
          {cv.shortLabel}
        </span>
      </div>

      {pal.sidebar ? (
        <div className="my-auto grid grid-cols-12 gap-3 pt-2">
          <div
            className="col-span-4 space-y-2 rounded-lg p-2.5"
            style={{ backgroundColor: pal.sidebar }}
          >
            <div className="h-1.5 w-10 rounded-sm" style={{ backgroundColor: pal.accent }} />
            <div className="h-1.5 w-full rounded-sm bg-white/30" />
            <div className="h-1.5 w-4/5 rounded-sm bg-white/25" />
            <div className="h-1.5 w-3/4 rounded-sm bg-white/25" />
          </div>
          <div className="col-span-8 space-y-2 py-1">
            <div className="h-1.5 w-16 rounded-sm" style={{ backgroundColor: pal.accent }} />
            <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: pal.ink }} />
            <div className="h-1.5 w-11/12 rounded-sm" style={{ backgroundColor: mutedInk }} />
            <div className="h-1.5 w-4/5 rounded-sm" style={{ backgroundColor: mutedInk }} />
            <div className="pt-1 h-1.5 w-14 rounded-sm" style={{ backgroundColor: pal.accent }} />
            <div className="h-1.5 w-10/12 rounded-sm" style={{ backgroundColor: mutedInk }} />
          </div>
        </div>
      ) : (
        <div className="my-auto space-y-2.5 pt-2">
          <div className="space-y-1.5">
            <div className="h-1.5 w-14 rounded-sm" style={{ backgroundColor: pal.accent }} />
            <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: pal.ink }} />
            <div className="h-1.5 w-11/12 rounded-sm" style={{ backgroundColor: mutedInk }} />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="space-y-1.5">
              <div className="h-1.5 w-12 rounded-sm" style={{ backgroundColor: pal.accent }} />
              <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: mutedInk }} />
              <div className="h-1.5 w-4/5 rounded-sm" style={{ backgroundColor: mutedInk }} />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-12 rounded-sm" style={{ backgroundColor: pal.accent }} />
              <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: mutedInk }} />
              <div className="h-1.5 w-3/4 rounded-sm" style={{ backgroundColor: mutedInk }} />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: pal.accent }} />
          <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: mutedInk }} />
        </div>
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pal.accent }} />
      </div>
    </div>
  );
}

function CleanUiPreview({ ui }: { ui: UiSampleItem }) {
  const cfg = UI_THEME_MAP[ui.id];
  const photo = UI_PHOTO_MAP[ui.id];

  return (
    <div
      dir="ltr"
      className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-2xl border transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      style={{
        backgroundColor: cfg.bodyBg,
        borderColor: cfg.dark
          ? 'rgba(142, 179, 152, 0.25)'
          : 'var(--border-hairline)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-3.5 py-2"
        style={{
          backgroundColor: cfg.chromeBg,
          borderColor: cfg.dark ? 'rgba(255,255,255,0.08)' : 'rgba(24,29,26,0.08)',
        }}
      >
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8EB398]" />
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-25" />
        </div>
        <span
          className="font-mono-tech text-[9.5px] font-semibold uppercase tracking-wider"
          style={{ color: cfg.chromeText }}
        >
          {ui.shortLabel}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-3 p-4">
        <div className={photo ? 'col-span-6 space-y-2' : 'col-span-12 space-y-2.5'}>
          <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: cfg.accent }} />
          <div className="h-2.5 w-4/5 rounded-sm" style={{ backgroundColor: cfg.textPrimary }} />
          <div className="h-2.5 w-3/5 rounded-sm opacity-75" style={{ backgroundColor: cfg.textPrimary }} />
          <div className="h-1.5 w-11/12 rounded-sm opacity-45" style={{ backgroundColor: cfg.textMuted }} />
          <div className="mt-2 h-5 w-16 rounded-full" style={{ backgroundColor: cfg.accent }} />
        </div>

        {photo && (
          <div className="col-span-6 h-full max-h-[140px] overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
            <img
              src={photo}
              alt={ui.shortLabel}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function CleanContentPreview({
  content,
  variantIndex,
}: {
  content: ContentSampleItem;
  variantIndex: number;
}) {
  const pal = CONTENT_PALETTES[variantIndex % CONTENT_PALETTES.length];

  return (
    <div
      dir="ltr"
      className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      style={{
        backgroundColor: pal.bg,
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] font-bold tracking-[0.16em]" style={{ color: pal.accent }}>
          {content.brandName}
        </span>
        <span className="font-mono-tech text-[9.5px] uppercase opacity-75" style={{ color: pal.ink }}>
          {content.shortLabel}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((slide) => (
          <div
            key={slide}
            className="flex h-24 flex-col justify-between rounded-xl p-2.5"
            style={{ backgroundColor: pal.card }}
          >
            <span className="h-1.5 w-6 rounded-full" style={{ backgroundColor: pal.accent }} />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-sm" style={{ backgroundColor: pal.ink }} />
              <div className="h-1.5 w-3/4 rounded-sm opacity-55" style={{ backgroundColor: pal.ink }} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        <span className="h-1 w-6 rounded-full" style={{ backgroundColor: pal.accent }} />
        <span className="h-1 w-3 rounded-full opacity-35" style={{ backgroundColor: pal.ink }} />
        <span className="h-1 w-3 rounded-full opacity-35" style={{ backgroundColor: pal.ink }} />
      </div>
    </div>
  );
}

export function BeforeAfterShowcaseSection({
  pricingCopy,
  language,
  onOpenAllSamples,
  onRequestSimilarDesign,
}: BeforeAfterShowcaseSectionProps) {
  const isEnglish = language === 'en';
  const copy = SHOWCASE_COPY[language];
  const p100Copy = PORTFOLIO_100_COPY[language];
  const ForwardArrow = isEnglish ? ArrowRight : ArrowLeft;
  const PrevIcon = isEnglish ? ChevronLeft : ChevronRight;
  const NextIcon = isEnglish ? ChevronRight : ChevronLeft;

  const [activeCategory, setActiveCategory] =
    useState<ShowcaseTabId>('graphic');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [modalItem, setModalItem] = useState<Portfolio100DesignItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const categories = useMemo(
    () => [
      { id: 'graphic' as const, label: copy.graphicTab },
      { id: 'social100' as const, label: copy.social100Tab },
      {
        id: 'cv' as const,
        label: pricingCopy.categories.find((c) => c.id === 'cv')?.title ?? 'CV',
      },
      {
        id: 'ui' as const,
        label: pricingCopy.categories.find((c) => c.id === 'ui')?.title ?? 'UI',
      },
      {
        id: 'content' as const,
        label:
          pricingCopy.categories.find((c) => c.id === 'content')?.title ??
          'Content',
      },
    ],
    [copy.graphicTab, copy.social100Tab, pricingCopy.categories]
  );

  const activeItems = useMemo(() => {
    if (activeCategory === 'graphic') return PORTFOLIO_GRAPHIC_50;
    if (activeCategory === 'social100') return PORTFOLIO_SOCIAL_50;
    if (activeCategory === 'cv') return CV_SAMPLES[language];
    if (activeCategory === 'ui') return UI_SAMPLES[language];
    return CONTENT_SAMPLES[language];
  }, [activeCategory, language]);

  const totalItems = activeItems.length;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isPaused || !isVisible || reducedMotion || modalItem || totalItems <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalItems);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, isVisible, reducedMotion, modalItem, totalItems]);

  const visibleSlots = useMemo(() => {
    if (totalItems === 0) return [];
    const safeBase = activeIndex % totalItems;
    return [0, 1, 2].map((offset) => {
      const idx = (safeBase + offset) % totalItems;
      return {
        slotIndex: offset,
        itemIndex: idx,
        item: activeItems[idx],
      };
    });
  }, [activeItems, activeIndex, totalItems]);

  const handleSelectCategory = (cat: ShowcaseTabId) => {
    setActiveCategory(cat);
    setActiveIndex(0);
  };

  const handleStep = (delta: number) => {
    if (totalItems <= 1) return;
    setActiveIndex((prev) => (prev + delta + totalItems) % totalItems);
  };

  const beforeAfterCategory: SampleServiceCategory =
    activeCategory === 'graphic' || activeCategory === 'social100'
      ? 'social'
      : activeCategory;

  const isPortfolio100Mode =
    activeCategory === 'graphic' || activeCategory === 'social100';

  const current100List =
    activeCategory === 'social100' ? PORTFOLIO_SOCIAL_50 : PORTFOLIO_GRAPHIC_50;
  const modalIdx = modalItem
    ? current100List.findIndex((x) => x.id === modalItem.id)
    : -1;

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-showcase)' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        {/* Heading + Clean Pagination Arrows */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`text-balance font-extrabold ${
              isEnglish
                ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
            }`}
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.heading}
          </h2>

          <div className="flex items-center gap-2">
            <span
              dir="ltr"
              className="font-mono-tech text-xs font-semibold tabular-nums me-1"
              style={{ color: 'var(--ink-muted)' }}
            >
              {String((activeIndex % totalItems) + 1).padStart(2, '0')} / {totalItems}
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label={copy.prevAria}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label={copy.nextAria}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Selector */}
        <div
          role="tablist"
          aria-label={copy.heading}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat.id)}
                className="min-h-[38px] cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:text-[13px]"
                style={{
                  borderColor: isSelected
                    ? 'var(--accent-primary)'
                    : 'var(--border-hairline)',
                  backgroundColor: isSelected
                    ? 'var(--accent-primary)'
                    : 'var(--bg-surface)',
                  color: isSelected
                    ? 'var(--accent-primary-ink)'
                    : 'var(--ink-secondary)',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Clean Auto-Rotating Design Previews */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {visibleSlots.map(({ slotIndex, itemIndex, item }) => (
            <div
              key={`${activeCategory}-${item.id}`}
              className={`showcase-soft-enter group ${
                slotIndex > 0 ? 'hidden sm:block' : ''
              }`}
            >
              {isPortfolio100Mode ? (
                <button
                  type="button"
                  onClick={() => setModalItem(item as Portfolio100DesignItem)}
                  className="block w-full cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-2xl"
                  aria-label={`${(item as Portfolio100DesignItem).code} — ${(item as Portfolio100DesignItem).title[language]}`}
                >
                  <Portfolio100Artwork
                    item={item as Portfolio100DesignItem}
                    language={language}
                  />
                </button>
              ) : activeCategory === 'cv' ? (
                <CleanCvPreview cv={item as CvSampleItem} />
              ) : activeCategory === 'ui' ? (
                <CleanUiPreview ui={item as UiSampleItem} />
              ) : (
                <CleanContentPreview
                  content={item as ContentSampleItem}
                  variantIndex={itemIndex}
                />
              )}
            </div>
          ))}
        </div>

        {/* Minimal Before & After Comparison */}
        <div
          className="mt-9 border-t pt-8"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <BeforeAfterGallery
            category={beforeAfterCategory}
            language={language}
          />
        </div>

        {/* Single Button Opening Dedicated Full Collection Page */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (activeCategory === 'graphic') {
                onOpenAllSamples('portfolio100', 'graphic');
              } else if (activeCategory === 'social100') {
                onOpenAllSamples('portfolio100', 'social');
              } else {
                onOpenAllSamples('concepts40', 'all');
              }
            }}
            className="studio-btn inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            <span>{copy.allSamplesCta}</span>
            <ForwardArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>

          <p
            className="text-center text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            {p100Copy.officialLogoNote}
          </p>
        </div>
      </div>

      {/* Quick Lightbox for Homepage Graphic / Social Previews */}
      <Portfolio100Modal
        item={modalItem}
        language={language}
        onClose={() => setModalItem(null)}
        onPrev={() => {
          if (modalIdx === -1) return;
          const prevIdx =
            (modalIdx - 1 + current100List.length) % current100List.length;
          setModalItem(current100List[prevIdx]);
        }}
        onNext={() => {
          if (modalIdx === -1) return;
          const nextIdx = (modalIdx + 1) % current100List.length;
          setModalItem(current100List[nextIdx]);
        }}
        onRequestSimilar={(_item, prefillText) => {
          setModalItem(null);
          onRequestSimilarDesign?.(prefillText);
        }}
      />

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
