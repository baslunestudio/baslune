import { useMemo, useState } from 'react';
import { Maximize2, Search, X } from 'lucide-react';
import { SiteLanguage } from '../../data/siteContent';
import {
  GraphicDisciplineId,
  PORTFOLIO_100_COPY,
  PORTFOLIO_ALL_100,
  PORTFOLIO_GRAPHIC_50,
  PORTFOLIO_SOCIAL_50,
  Portfolio100DesignItem,
  PortfolioCollectionType,
  SocialDisciplineId,
} from '../../data/samples/portfolio100Data';
import { OfficialBasluneLogo } from '../OfficialBasluneLogo';
import { Portfolio100Artwork } from './Portfolio100Renderer';
import { Portfolio100Modal } from './Portfolio100Modal';

export type CollectionFilterTab = 'all' | PortfolioCollectionType;

interface Portfolio100GalleryProps {
  language: SiteLanguage;
  initialCollection?: CollectionFilterTab;
  onRequestSimilar: (
    category: 'social' | 'ui',
    prefillNote: string
  ) => void;
}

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

export function Portfolio100Gallery({
  language,
  initialCollection = 'all',
  onRequestSimilar,
}: Portfolio100GalleryProps) {
  const isEnglish = language === 'en';
  const copy = PORTFOLIO_100_COPY[language];

  const [collectionTab, setCollectionTab] =
    useState<CollectionFilterTab>(initialCollection);
  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] =
    useState<Portfolio100DesignItem | null>(null);

  const baseList = useMemo(() => {
    if (collectionTab === 'graphic') return PORTFOLIO_GRAPHIC_50;
    if (collectionTab === 'social') return PORTFOLIO_SOCIAL_50;
    return PORTFOLIO_ALL_100;
  }, [collectionTab]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseList.filter((item) => {
      if (disciplineFilter !== 'all' && item.discipline !== disciplineFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.code,
        item.title[language],
        item.subject[language],
        item.visualStyle[language],
        item.concept[language],
        item.artworkHeadline[language],
        item.artworkTag,
        item.formatSpec,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [baseList, disciplineFilter, searchQuery, language]);

  const handleSelectCollection = (tab: CollectionFilterTab) => {
    setCollectionTab(tab);
    setDisciplineFilter('all');
  };

  const handleResetFilters = () => {
    setDisciplineFilter('all');
    setSearchQuery('');
  };

  const countText = copy.showingTemplate
    .replace('{shown}', String(filteredItems.length))
    .replace('{total}', String(baseList.length));

  const currentModalIndex = activeModalItem
    ? filteredItems.findIndex((i) => i.id === activeModalItem.id)
    : -1;

  const handleModalStep = (delta: number) => {
    if (filteredItems.length === 0 || currentModalIndex === -1) return;
    const nextIdx =
      (currentModalIndex + delta + filteredItems.length) % filteredItems.length;
    setActiveModalItem(filteredItems[nextIdx]);
  };

  return (
    <div
      className="studio-card rounded-[28px] border p-5 sm:p-8"
      style={{ borderColor: 'var(--border-accent)' }}
    >
      {/* Top Official Brand Identity Reference Header */}
      <div
        className="flex flex-col gap-5 border-b pb-6 md:flex-row md:items-center md:justify-between"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex items-start gap-4">
          <OfficialBasluneLogo
            size="lg"
            frame="seal"
            alt="BASLUNE Official Logo Reference"
          />
          <div className="min-w-0">
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {copy.officialLogoBadge}
            </span>
            <h2
              className={`mt-1 font-extrabold ${
                isEnglish
                  ? 'text-xl sm:text-2xl leading-[1.2] tracking-[-0.02em]'
                  : 'text-xl sm:text-2xl leading-[1.35]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.collectionTitle}
            </h2>
            <p
              className={`mt-1.5 max-w-2xl text-xs sm:text-sm ${
                isEnglish ? 'leading-[1.6]' : 'leading-[1.82]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {copy.collectionSubtitle}
            </p>
            <p
              className="mt-1.5 text-[11px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {copy.officialLogoNote}
            </p>
          </div>
        </div>
      </div>

      {/* Main Collection Switcher: All 100 | 50 Graphic | 50 Social */}
      <div
        role="tablist"
        aria-label={copy.collectionTitle}
        className="mt-5 flex flex-wrap items-center gap-2"
      >
        {(
          [
            { id: 'all', label: copy.tabs.all100, count: 100 },
            { id: 'graphic', label: copy.tabs.graphic50, count: 50 },
            { id: 'social', label: copy.tabs.social50, count: 50 },
          ] as const
        ).map((tab) => {
          const isSelected = collectionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCollection(tab.id)}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{
                borderColor: isSelected
                  ? 'var(--accent-primary)'
                  : 'var(--border-hairline)',
                backgroundColor: isSelected
                  ? 'var(--accent-primary)'
                  : 'var(--bg-elevated)',
                color: isSelected
                  ? 'var(--accent-primary-ink)'
                  : 'var(--ink-secondary)',
              }}
            >
              <span>{tab.label}</span>
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums text-[10.5px] opacity-80"
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Discipline Filter Bar */}
      <div
        className="mt-4 space-y-3 rounded-2xl border p-4"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 start-3.5"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="min-h-[42px] w-full rounded-xl border py-2 ps-10 pe-10 text-xs outline-none transition-colors focus:border-[var(--accent-primary)] sm:text-[13px]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={copy.resetLabel}
                className="absolute top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg end-2 hover:bg-[var(--accent-sage-wash)]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <span
            className="font-mono-tech shrink-0 text-[11px] font-bold tabular-nums"
            style={{ color: 'var(--accent-primary)' }}
          >
            {countText}
          </span>
        </div>

        {/* Discipline Chips when Graphic or Social is active */}
        {collectionTab !== 'all' && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {(collectionTab === 'graphic'
              ? GRAPHIC_DISCIPLINES
              : SOCIAL_DISCIPLINES
            ).map((discKey) => {
              const isActive = disciplineFilter === discKey;
              const label =
                collectionTab === 'graphic'
                  ? copy.graphicDisciplines[discKey as 'all' | GraphicDisciplineId]
                  : copy.socialDisciplines[discKey as 'all' | SocialDisciplineId];
              return (
                <button
                  key={discKey}
                  type="button"
                  onClick={() => setDisciplineFilter(discKey)}
                  aria-pressed={isActive}
                  className="inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px] sm:py-1"
                  style={{
                    borderColor: isActive
                      ? 'var(--accent-primary)'
                      : 'var(--border-hairline)',
                    backgroundColor: isActive
                      ? 'var(--accent-sage-wash)'
                      : 'var(--bg-surface)',
                    color: isActive
                      ? 'var(--ink-primary)'
                      : 'var(--ink-secondary)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div
          className="mt-6 rounded-2xl border p-8 text-center"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <p
            className="text-sm font-bold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.emptyTitle}
          </p>
          <p
            className="mt-1.5 text-xs"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {copy.emptyBody}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl border px-4 py-1.5 text-xs font-bold transition-colors hover:border-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--accent-primary)',
              backgroundColor: 'var(--accent-sage-wash)',
              color: 'var(--ink-primary)',
            }}
          >
            {copy.resetLabel}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const disciplineLabel =
              item.collection === 'graphic'
                ? copy.graphicDisciplines[
                    item.discipline as keyof typeof copy.graphicDisciplines
                  ]
                : copy.socialDisciplines[
                    item.discipline as keyof typeof copy.socialDisciplines
                  ];

            return (
              <article
                key={item.id}
                className="studio-card flex flex-col overflow-hidden rounded-2xl border p-3.5 sm:p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {/* Clean Unboxed Metadata Line */}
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

                {/* Unique Artwork Preview with Exact Official BASLUNE Logo */}
                <button
                  type="button"
                  onClick={() => setActiveModalItem(item)}
                  className="block w-full cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-2xl"
                  aria-label={`${item.code} — ${item.title[language]}`}
                >
                  <Portfolio100Artwork item={item} language={language} />
                </button>

                {/* Title + Subtle Inspect Trigger */}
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
                    onClick={() => setActiveModalItem(item)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px] sm:py-1"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{copy.inspectLabel}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal for Any of the 100 Designs */}
      <Portfolio100Modal
        item={activeModalItem}
        language={language}
        onClose={() => setActiveModalItem(null)}
        onPrev={() => handleModalStep(-1)}
        onNext={() => handleModalStep(1)}
        onRequestSimilar={(designItem, prefillText) => {
          setActiveModalItem(null);
          onRequestSimilar(
            designItem.collection === 'social' ? 'social' : 'ui',
            prefillText
          );
        }}
      />
    </div>
  );
}
