import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { SiteContent, SiteLanguage } from '../data/siteContent';
import { CV_SAMPLES } from '../data/samples/cvSamples';
import { SOCIAL_SAMPLES } from '../data/samples/socialSamples';
import { UI_SAMPLES } from '../data/samples/uiSamples';
import { CONTENT_SAMPLES } from '../data/samples/contentSamples';
import { SAMPLE_GALLERY_COPY } from '../data/samples/galleryCopy';
import { ENHANCEMENTS_COPY } from '../data/samples/enhancementsCopy';
import {
  CONTENT_STYLE_GROUP_MAP,
  CV_STYLE_GROUP_MAP,
  SampleServiceCategory,
  SampleStyleGroup,
  SOCIAL_STYLE_GROUP_MAP,
  UI_STYLE_GROUP_MAP,
} from '../data/samples/sampleMetadata';
import { SampleFilterBar } from './samples/SampleFilterBar';
import { CvSamplesGallery } from './samples/CvSamplesGallery';
import { SocialSamplesGallery } from './samples/SocialSamplesGallery';
import { UiSamplesGallery } from './samples/UiSamplesGallery';
import { ContentSamplesGallery } from './samples/ContentSamplesGallery';
import {
  ActiveDetailTarget,
  SampleDetailModal,
} from './samples/SampleDetailModal';

export type SampleCategoryId = SampleServiceCategory;
export type SampleTabValue = 'all' | SampleCategoryId;

interface ServiceSamplesPanelProps {
  copy: SiteContent['pricing'];
  language: SiteLanguage;
  activeCategory: SampleTabValue;
  onSelectCategory: (category: SampleTabValue) => void;
  onClose?: () => void;
  onRequestSimilar: (
    category: SampleCategoryId,
    prefillNote: string
  ) => void;
}

export function ServiceSamplesPanel({
  copy,
  language,
  activeCategory,
  onSelectCategory,
  onClose,
  onRequestSimilar,
}: ServiceSamplesPanelProps) {
  const isEnglish = language === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [styleFilter, setStyleFilter] = useState<'all' | SampleStyleGroup>('all');
  const [selectedSampleByCat, setSelectedSampleByCat] = useState<
    Record<SampleCategoryId, string | null>
  >({
    cv: null,
    social: null,
    ui: null,
    content: null,
  });
  const [detailTarget, setDetailTarget] = useState<ActiveDetailTarget | null>(
    null
  );

  const galleryCopy = SAMPLE_GALLERY_COPY[language];
  const enhCopy = ENHANCEMENTS_COPY[language];

  const cvItems = CV_SAMPLES[language];
  const socialItems = SOCIAL_SAMPLES[language];
  const uiItems = UI_SAMPLES[language];
  const contentItems = CONTENT_SAMPLES[language];

  const categoryTitles = useMemo(() => {
    const map: Record<SampleCategoryId, string> = {
      cv: copy.categories.find((c) => c.id === 'cv')?.title ?? 'CV Design',
      social:
        copy.categories.find((c) => c.id === 'social')?.title ??
        'Social Media Design',
      ui:
        copy.categories.find((c) => c.id === 'ui')?.title ??
        'Website UI Design',
      content:
        copy.categories.find((c) => c.id === 'content')?.title ??
        'Content & Concepts',
    };
    return map;
  }, [copy.categories]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesQuery = (haystackParts: (string | undefined)[]) => {
    if (!normalizedQuery) return true;
    const joined = haystackParts.filter(Boolean).join(' ').toLowerCase();
    return joined.includes(normalizedQuery);
  };

  const filteredCv = useMemo(() => {
    const catPick =
      activeCategory === 'cv' ? selectedSampleByCat.cv : null;
    return cvItems.filter((item) => {
      if (catPick && item.id !== catPick) return false;
      if (styleFilter !== 'all' && CV_STYLE_GROUP_MAP[item.id] !== styleFilter) {
        return false;
      }
      return matchesQuery([
        item.index,
        item.styleTag,
        item.shortLabel,
        item.fullName,
        item.role,
        item.captionNote,
        item.summary,
        ...item.skills,
      ]);
    });
  }, [cvItems, activeCategory, selectedSampleByCat.cv, styleFilter, normalizedQuery]);

  const filteredSocial = useMemo(() => {
    const catPick =
      activeCategory === 'social' ? selectedSampleByCat.social : null;
    return socialItems.filter((item) => {
      if (catPick && item.id !== catPick) return false;
      if (
        styleFilter !== 'all' &&
        SOCIAL_STYLE_GROUP_MAP[item.id] !== styleFilter
      ) {
        return false;
      }
      return matchesQuery([
        item.index,
        item.industry,
        item.shortLabel,
        item.brandName,
        item.headline,
        item.subline,
        item.captionNote,
      ]);
    });
  }, [
    socialItems,
    activeCategory,
    selectedSampleByCat.social,
    styleFilter,
    normalizedQuery,
  ]);

  const filteredUi = useMemo(() => {
    const catPick =
      activeCategory === 'ui' ? selectedSampleByCat.ui : null;
    return uiItems.filter((item) => {
      if (catPick && item.id !== catPick) return false;
      if (styleFilter !== 'all' && UI_STYLE_GROUP_MAP[item.id] !== styleFilter) {
        return false;
      }
      return matchesQuery([
        item.index,
        item.shortLabel,
        item.title,
        item.subtitle,
        item.brand,
        item.heroHeadline,
        item.heroSub,
        item.captionNote,
      ]);
    });
  }, [uiItems, activeCategory, selectedSampleByCat.ui, styleFilter, normalizedQuery]);

  const filteredContent = useMemo(() => {
    const catPick =
      activeCategory === 'content' ? selectedSampleByCat.content : null;
    return contentItems.filter((item) => {
      if (catPick && item.id !== catPick) return false;
      if (
        styleFilter !== 'all' &&
        (CONTENT_STYLE_GROUP_MAP[item.id] ?? 'minimal') !== styleFilter
      ) {
        return false;
      }
      return matchesQuery([
        item.index,
        item.shortLabel,
        item.industry,
        item.brandName,
        item.campaignTitle,
        item.objective,
        item.tone,
        ...item.pillars,
        ...item.concepts.map((c) => `${c.hook} ${c.caption}`),
      ]);
    });
  }, [
    contentItems,
    activeCategory,
    selectedSampleByCat.content,
    styleFilter,
    normalizedQuery,
  ]);

  const shownCount =
    activeCategory === 'all'
      ? filteredCv.length +
        filteredSocial.length +
        filteredUi.length +
        filteredContent.length
      : activeCategory === 'cv'
        ? filteredCv.length
        : activeCategory === 'social'
          ? filteredSocial.length
          : activeCategory === 'ui'
            ? filteredUi.length
            : filteredContent.length;

  const totalCount = activeCategory === 'all' ? 40 : 10;

  const singleCategoryItemOptions =
    activeCategory === 'all'
      ? undefined
      : activeCategory === 'cv'
        ? cvItems.map((i) => ({ id: i.id, index: i.index, label: i.shortLabel }))
        : activeCategory === 'social'
          ? socialItems.map((i) => ({ id: i.id, index: i.index, label: i.shortLabel }))
          : activeCategory === 'ui'
            ? uiItems.map((i) => ({ id: i.id, index: i.index, label: i.shortLabel }))
            : contentItems.map((i) => ({ id: i.id, index: i.index, label: i.shortLabel }));

  const resetAllFilters = () => {
    setSearchQuery('');
    setStyleFilter('all');
    setSelectedSampleByCat({
      cv: null,
      social: null,
      ui: null,
      content: null,
    });
  };

  return (
    <div
      id="pricing-samples"
      className="studio-card rounded-[28px] border p-5 sm:p-8"
      style={{
        borderColor: 'var(--border-accent)',
      }}
    >
      {/* Header Row with Title & Optional Close Button */}
      <div
        className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span
              className="h-0.5 w-8 shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {galleryCopy.conceptBadge}
            </span>
          </div>

          <h3
            className={`mt-3 font-semibold ${
              isEnglish
                ? 'text-xl sm:text-2xl leading-[1.25] tracking-[-0.02em]'
                : 'text-xl sm:text-2xl leading-[1.4]'
            }`}
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.samplesSectionTitle}
          </h3>

          <p
            className={`mt-2 max-w-2xl text-xs sm:text-sm ${
              isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {copy.samplesSectionSubtitle}
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.hideSamplesLabel}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border px-4 py-2 text-xs font-medium transition-colors duration-200 hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink-primary)',
            }}
          >
            <span>{copy.hideSamplesLabel}</span>
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Category Switcher Tabs (Includes All 40 + 4 Services) */}
      <div
        role="tablist"
        aria-label={copy.samplesTabAria}
        className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          aria-controls="sample-panel-all"
          onClick={() => onSelectCategory('all')}
          className="col-span-2 flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-start text-[11px] font-semibold leading-snug transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:col-span-1 sm:px-4 sm:text-xs"
          style={{
            borderColor:
              activeCategory === 'all'
                ? 'var(--accent-champagne)'
                : 'var(--border-hairline)',
            backgroundColor:
              activeCategory === 'all'
                ? 'var(--accent-champagne-wash)'
                : 'var(--bg-elevated)',
            color:
              activeCategory === 'all'
                ? 'var(--ink-primary)'
                : 'var(--ink-secondary)',
          }}
        >
          <span>{enhCopy.allServicesTabLabel}</span>
          <span
            dir="ltr"
            className="font-mono-tech tabular-nums text-[10px] opacity-80 [unicode-bidi:isolate]"
            style={{ color: 'var(--accent-champagne-ink)' }}
          >
            (40)
          </span>
        </button>

        {copy.categories.map((cat) => {
          const isSelected = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`sample-panel-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className="flex min-h-[44px] cursor-pointer items-center justify-start gap-2 rounded-xl border px-3 py-2 text-start text-[11px] font-medium leading-snug transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:px-4 sm:text-xs"
              style={{
                borderColor: isSelected
                  ? 'var(--accent-champagne)'
                  : 'var(--border-hairline)',
                backgroundColor: isSelected
                  ? 'var(--accent-champagne-wash)'
                  : 'var(--bg-elevated)',
                color: isSelected
                  ? 'var(--ink-primary)'
                  : 'var(--ink-secondary)',
              }}
            >
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums shrink-0 text-[10.5px] sm:text-[11px] [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-champagne-ink)' }}
              >
                {cat.index}
              </span>
              <span>{cat.title}</span>
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums ms-auto text-[10px] opacity-75 [unicode-bidi:isolate]"
              >
                (10)
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Category Showcase */}
      <div
        className="mt-6"
        id={`sample-panel-${activeCategory}`}
        role="tabpanel"
      >
        <SampleFilterBar
          language={language}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          styleFilter={styleFilter}
          onStyleFilterChange={setStyleFilter}
          shownCount={shownCount}
          totalCount={totalCount}
          itemOptions={singleCategoryItemOptions}
          selectedItemId={
            activeCategory === 'all'
              ? null
              : selectedSampleByCat[activeCategory]
          }
          onSelectItem={
            activeCategory === 'all'
              ? undefined
              : (id) =>
                  setSelectedSampleByCat((prev) => ({
                    ...prev,
                    [activeCategory]: id,
                  }))
          }
          allLabel={galleryCopy.filterAllLabel}
        />

        {/* Empty State */}
        {shownCount === 0 && (
          <div
            className="rounded-2xl border p-8 text-center"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {enhCopy.noResultsTitle}
            </p>
            <p
              className="mt-1.5 text-xs"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {enhCopy.noResultsBody}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl border px-4 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
              style={{
                borderColor: 'var(--accent-champagne)',
                backgroundColor: 'var(--accent-champagne-wash)',
                color: 'var(--ink-primary)',
              }}
            >
              {enhCopy.resetFiltersCta}
            </button>
          </div>
        )}

        {/* Single-Category Render OR Unified 40-Sample Render */}
        <div className="space-y-10">
          {(activeCategory === 'all' || activeCategory === 'cv') &&
            filteredCv.length > 0 && (
              <div>
                {activeCategory === 'all' && (
                  <h4
                    className="mb-4 flex items-center gap-2 text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-champagne-ink)' }}
                    >
                      01
                    </span>
                    <span>{categoryTitles.cv}</span>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs font-normal [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({filteredCv.length})
                    </span>
                  </h4>
                )}
                <CvSamplesGallery
                  items={filteredCv}
                  conceptBadge={galleryCopy.conceptBadge}
                  isEnglish={isEnglish}
                  inspectLabel={enhCopy.inspectDetailCta}
                  onInspect={(item) =>
                    setDetailTarget({
                      category: 'cv',
                      categoryLabel: categoryTitles.cv,
                      item,
                      styleGroup: CV_STYLE_GROUP_MAP[item.id],
                    })
                  }
                />
              </div>
            )}

          {(activeCategory === 'all' || activeCategory === 'social') &&
            filteredSocial.length > 0 && (
              <div>
                {activeCategory === 'all' && (
                  <h4
                    className="mb-4 flex items-center gap-2 text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-champagne-ink)' }}
                    >
                      02
                    </span>
                    <span>{categoryTitles.social}</span>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs font-normal [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({filteredSocial.length})
                    </span>
                  </h4>
                )}
                <SocialSamplesGallery
                  items={filteredSocial}
                  conceptBadge={galleryCopy.conceptBadge}
                  isEnglish={isEnglish}
                  inspectLabel={enhCopy.inspectDetailCta}
                  onInspect={(item) =>
                    setDetailTarget({
                      category: 'social',
                      categoryLabel: categoryTitles.social,
                      item,
                      styleGroup: SOCIAL_STYLE_GROUP_MAP[item.id],
                    })
                  }
                />
              </div>
            )}

          {(activeCategory === 'all' || activeCategory === 'ui') &&
            filteredUi.length > 0 && (
              <div>
                {activeCategory === 'all' && (
                  <h4
                    className="mb-4 flex items-center gap-2 text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-champagne-ink)' }}
                    >
                      03
                    </span>
                    <span>{categoryTitles.ui}</span>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs font-normal [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({filteredUi.length})
                    </span>
                  </h4>
                )}
                <UiSamplesGallery
                  items={filteredUi}
                  conceptBadge={galleryCopy.conceptBadge}
                  uiOnlyBanner={galleryCopy.uiOnlyBanner}
                  desktopLabel={galleryCopy.desktopLabel}
                  mobileLabel={galleryCopy.mobileLabel}
                  isEnglish={isEnglish}
                  inspectLabel={enhCopy.inspectDetailCta}
                  onInspect={(item) =>
                    setDetailTarget({
                      category: 'ui',
                      categoryLabel: categoryTitles.ui,
                      item,
                      styleGroup: UI_STYLE_GROUP_MAP[item.id],
                    })
                  }
                />
              </div>
            )}

          {(activeCategory === 'all' || activeCategory === 'content') &&
            filteredContent.length > 0 && (
              <div>
                {activeCategory === 'all' && (
                  <h4
                    className="mb-4 flex items-center gap-2 text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-champagne-ink)' }}
                    >
                      04
                    </span>
                    <span>{categoryTitles.content}</span>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-xs font-normal [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({filteredContent.length})
                    </span>
                  </h4>
                )}
                <ContentSamplesGallery
                  items={filteredContent}
                  conceptBadge={galleryCopy.conceptBadge}
                  isEnglish={isEnglish}
                  inspectLabel={enhCopy.inspectDetailCta}
                  onInspect={(item) =>
                    setDetailTarget({
                      category: 'content',
                      categoryLabel: categoryTitles.content,
                      item,
                      styleGroup: CONTENT_STYLE_GROUP_MAP[item.id] ?? 'minimal',
                    })
                  }
                />
              </div>
            )}
        </div>
      </div>

      {/* Sample Detail View Modal */}
      <SampleDetailModal
        target={detailTarget}
        language={language}
        onClose={() => setDetailTarget(null)}
        onRequestSimilar={(cat, prefillNote) => {
          setDetailTarget(null);
          onRequestSimilar(cat, prefillNote);
        }}
      />

      {/* Explicit Fictional Sample Disclaimer */}
      <p
        className={`mt-6 border-t pt-4 text-xs ${
          isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
        }`}
        style={{
          borderColor: 'var(--border-hairline)',
          color: 'var(--ink-muted)',
        }}
      >
        {copy.samplesDisclaimer}
      </p>
    </div>
  );
}
