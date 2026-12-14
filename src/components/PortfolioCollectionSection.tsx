import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { SiteLanguage } from '../data/siteContent';
import {
  GraphicDisciplineId,
  PORTFOLIO_100_COPY,
  PORTFOLIO_GRAPHIC_50,
  PORTFOLIO_SOCIAL_50,
  Portfolio100DesignItem,
  PortfolioCollectionType,
  SocialDisciplineId,
} from '../data/samples/portfolio100Data';
import { PORTFOLIO_SECTION_HEADERS } from '../data/portfolioProfileData';
import { Portfolio100Artwork } from './samples/Portfolio100Renderer';
import { Portfolio100Modal } from './samples/Portfolio100Modal';
import { BeforeAfterGallery } from './samples/BeforeAfterGallery';
import { CollectionFilterTab } from './samples/Portfolio100Gallery';

interface PortfolioCollectionSectionProps {
  collection: PortfolioCollectionType;
  language: SiteLanguage;
  onOpenAllSamples: (
    initialTab?: 'portfolio100' | 'concepts40',
    initial100Filter?: CollectionFilterTab
  ) => void;
  onRequestSimilarDesign?: (prefillNote: string) => void;
}

const ITEMS_PER_PAGE = 6;

const GRAPHIC_DISCIPLINES: ('all' | GraphicDisciplineId)[] = [
  'all',
  'identity',
  'editorial',
  'packaging',
  'signage',
  'digital',
];

const SOCIAL_DISCIPLINES: ('all' | SocialDisciplineId)[] = [
  'all',
  'launch',
  'hospitality',
  'corporate',
  'lifestyle',
  'editorial',
];

export function PortfolioCollectionSection({
  collection,
  language,
  onOpenAllSamples,
  onRequestSimilarDesign,
}: PortfolioCollectionSectionProps) {
  const isEnglish = language === 'en';
  const isGraphic = collection === 'graphic';
  const sectionId = isGraphic ? 'graphic-portfolio' : 'social-portfolio';
  const bandColor = isGraphic ? 'var(--band-graphic)' : 'var(--band-social)';

  const p100Copy = PORTFOLIO_100_COPY[language];
  const headerCopy = PORTFOLIO_SECTION_HEADERS[language];
  const ForwardArrow = isEnglish ? ArrowRight : ArrowLeft;
  const PrevIcon = isEnglish ? ChevronLeft : ChevronRight;
  const NextIcon = isEnglish ? ChevronRight : ChevronLeft;

  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [pageIndex, setPageIndex] = useState(0);
  const [modalItem, setModalItem] = useState<Portfolio100DesignItem | null>(null);
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);

  const allItems = isGraphic ? PORTFOLIO_GRAPHIC_50 : PORTFOLIO_SOCIAL_50;
  const disciplines = isGraphic ? GRAPHIC_DISCIPLINES : SOCIAL_DISCIPLINES;

  const filteredItems = useMemo(() => {
    if (disciplineFilter === 'all') return allItems;
    return allItems.filter((item) => item.discipline === disciplineFilter);
  }, [allItems, disciplineFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const startIdx = safePage * ITEMS_PER_PAGE;
  const pageItems = filteredItems.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const rangeStart = filteredItems.length === 0 ? 0 : startIdx + 1;
  const rangeEnd = Math.min(startIdx + ITEMS_PER_PAGE, filteredItems.length);

  const handleSelectDiscipline = (key: string) => {
    setDisciplineFilter(key);
    setPageIndex(0);
  };

  const handleStepPage = (delta: number) => {
    setPageIndex((prev) => (prev + delta + totalPages) % totalPages);
  };

  const modalIndex = modalItem
    ? filteredItems.findIndex((i) => i.id === modalItem.id)
    : -1;

  const handleModalStep = (delta: number) => {
    if (modalIndex === -1 || filteredItems.length === 0) return;
    const nextIdx =
      (modalIndex + delta + filteredItems.length) % filteredItems.length;
    setModalItem(filteredItems[nextIdx]);
  };

  return (
    <section
      id={sectionId}
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: bandColor }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        {/* Heading + Pagination Bar */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {isGraphic ? p100Copy.tabs.graphic50 : p100Copy.tabs.social50}
            </span>
            <h2
              className={`mt-2 text-balance font-extrabold ${
                isEnglish
                  ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                  : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {isGraphic ? headerCopy.graphicTitle : headerCopy.socialTitle}
            </h2>
            <p
              className={`mt-2.5 text-sm sm:text-base ${
                isEnglish ? 'leading-[1.68]' : 'leading-[1.88]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {isGraphic ? headerCopy.graphicSubtitle : headerCopy.socialSubtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-start lg:self-end">
            <span
              dir="ltr"
              className="font-mono-tech me-1 text-xs font-semibold tabular-nums [unicode-bidi:isolate]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {String(rangeStart).padStart(2, '0')}–
              {String(rangeEnd).padStart(2, '0')} / {filteredItems.length}
            </span>

            <button
              type="button"
              onClick={() => handleStepPage(-1)}
              aria-label={p100Copy.modal.prevDesign}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-9 sm:w-9"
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
              onClick={() => handleStepPage(1)}
              aria-label={p100Copy.modal.nextDesign}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-9 sm:w-9"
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

        {/* Discipline Filter Tabs */}
        <div
          role="tablist"
          aria-label={isGraphic ? headerCopy.graphicTitle : headerCopy.socialTitle}
          className="mt-6 flex flex-wrap items-center gap-1.5"
        >
          {disciplines.map((discKey) => {
            const isSelected = disciplineFilter === discKey;
            const label = isGraphic
              ? p100Copy.graphicDisciplines[
                  discKey as 'all' | GraphicDisciplineId
                ]
              : p100Copy.socialDisciplines[discKey as 'all' | SocialDisciplineId];

            return (
              <button
                key={discKey}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectDiscipline(discKey)}
                className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px] sm:py-1"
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
                {label}
              </button>
            );
          })}
        </div>

        {/* Clean 6-per-page Portfolio Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => {
            const disciplineLabel = isGraphic
              ? p100Copy.graphicDisciplines[
                  item.discipline as keyof typeof p100Copy.graphicDisciplines
                ]
              : p100Copy.socialDisciplines[
                  item.discipline as keyof typeof p100Copy.socialDisciplines
                ];

            return (
              <article
                key={item.id}
                className="studio-card group flex flex-col overflow-hidden rounded-2xl border p-3.5 sm:p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span
                      dir="ltr"
                      className="font-mono-tech shrink-0 font-bold tabular-nums [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {item.code}
                    </span>
                    <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                      ·
                    </span>
                    <span
                      className="truncate font-semibold"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {disciplineLabel}
                    </span>
                  </div>
                  <span
                    className="shrink-0 text-[10.5px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.visualStyle[language]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setModalItem(item)}
                  aria-label={`${item.code} — ${item.title[language]}`}
                  className="block w-full cursor-pointer rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <Portfolio100Artwork item={item} language={language} />
                </button>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      className="truncate text-xs font-extrabold sm:text-[13px]"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {item.title[language]}
                    </h3>
                    <p
                      dir="ltr"
                      className="font-mono-tech mt-0.5 truncate text-[10px] [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {item.formatSpec}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalItem(item)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[34px] sm:py-1"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{p100Copy.inspectLabel}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Optional Before/After Reveal in Social Section + Full 50 Explorer Action */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAllSamples('portfolio100', collection)}
              className="studio-btn inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>
                {isGraphic
                  ? headerCopy.exploreAllGraphic
                  : headerCopy.exploreAllSocial}
              </span>
              <ForwardArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>

            {!isGraphic && (
              <button
                type="button"
                onClick={() => setShowBeforeAfter((prev) => !prev)}
                aria-expanded={showBeforeAfter}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'transparent',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span>
                  {showBeforeAfter
                    ? headerCopy.beforeAfterToggleHide
                    : headerCopy.beforeAfterToggleShow}
                </span>
              </button>
            )}
          </div>

          <p
            className="text-center text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            {p100Copy.officialLogoNote}
          </p>
        </div>

        {!isGraphic && showBeforeAfter && (
          <div
            className="mt-8 border-t pt-8"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <BeforeAfterGallery category="social" language={language} />
          </div>
        )}
      </div>

      {/* Interactive Modal for Full-Resolution Design Inspection */}
      <Portfolio100Modal
        item={modalItem}
        language={language}
        onClose={() => setModalItem(null)}
        onPrev={() => handleModalStep(-1)}
        onNext={() => handleModalStep(1)}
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
