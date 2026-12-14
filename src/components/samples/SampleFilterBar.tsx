import { Search, X } from 'lucide-react';
import {
  SAMPLE_STYLE_LABELS,
  SampleStyleGroup,
} from '../../data/samples/sampleMetadata';
import { SiteLanguage } from '../../data/siteContent';
import { ENHANCEMENTS_COPY } from '../../data/samples/enhancementsCopy';

export interface FilterOption {
  id: string;
  index: string;
  label: string;
}

interface SampleFilterBarProps {
  language: SiteLanguage;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  styleFilter: 'all' | SampleStyleGroup;
  onStyleFilterChange: (style: 'all' | SampleStyleGroup) => void;
  shownCount: number;
  totalCount: number;
  itemOptions?: FilterOption[];
  selectedItemId?: string | null;
  onSelectItem?: (id: string | null) => void;
  allLabel?: string;
}

const STYLE_KEYS: ('all' | SampleStyleGroup)[] = [
  'all',
  'minimal',
  'luxury',
  'corporate',
  'creative',
  'technical',
];

export function SampleFilterBar({
  language,
  searchQuery,
  onSearchChange,
  styleFilter,
  onStyleFilterChange,
  shownCount,
  totalCount,
  itemOptions,
  selectedItemId,
  onSelectItem,
  allLabel,
}: SampleFilterBarProps) {
  const copy = ENHANCEMENTS_COPY[language];
  const styleLabels = SAMPLE_STYLE_LABELS[language];

  const countText = copy.showingCountTemplate
    .replace('{shown}', String(shownCount))
    .replace('{total}', String(totalCount));

  return (
    <div
      className="mb-6 space-y-4 rounded-2xl border p-4 sm:p-5"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      {/* Top Row: Search Box + Live Result Counter */}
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
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="min-h-[42px] w-full rounded-xl border py-2 ps-10 pe-10 text-xs outline-none transition-colors focus:border-[var(--accent-champagne)] sm:text-[13px]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={copy.clearSearchAria}
              className="absolute top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg end-2 hover:bg-[var(--accent-champagne-wash)]"
              style={{ color: 'var(--ink-muted)' }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <span
          className="font-mono-tech shrink-0 text-[11px] font-semibold"
          style={{ color: 'var(--accent-champagne-ink)' }}
        >
          {countText}
        </span>
      </div>

      {/* Middle Row: Design Style Filter */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span
          className="text-[11px] font-medium me-1"
          style={{ color: 'var(--ink-muted)' }}
        >
          {copy.styleFilterLabel}
        </span>
        {STYLE_KEYS.map((styleKey) => {
          const isActive = styleFilter === styleKey;
          return (
            <button
              key={styleKey}
              type="button"
              onClick={() => onStyleFilterChange(styleKey)}
              aria-pressed={isActive}
              className="inline-flex min-h-[36px] cursor-pointer items-center rounded-xl border px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
              style={{
                borderColor: isActive
                  ? 'var(--accent-champagne)'
                  : 'var(--border-hairline)',
                backgroundColor: isActive
                  ? 'var(--accent-champagne-wash)'
                  : 'var(--bg-surface)',
                color: isActive
                  ? 'var(--ink-primary)'
                  : 'var(--ink-secondary)',
              }}
            >
              {styleLabels[styleKey]}
            </button>
          );
        })}
      </div>

      {/* Bottom Row: Optional Single-Category Quick Jump 01..10 */}
      {itemOptions && onSelectItem && (
        <div
          className="flex flex-wrap items-center gap-1.5 border-t pt-3.5 sm:gap-2"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {allLabel && (
            <button
              type="button"
              onClick={() => onSelectItem(null)}
              aria-pressed={selectedItemId === null}
              className="inline-flex min-h-[36px] cursor-pointer items-center rounded-xl border px-3 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
              style={{
                borderColor:
                  selectedItemId === null
                    ? 'var(--accent-champagne)'
                    : 'var(--border-hairline)',
                backgroundColor:
                  selectedItemId === null
                    ? 'var(--accent-champagne-wash)'
                    : 'var(--bg-surface)',
                color:
                  selectedItemId === null
                    ? 'var(--ink-primary)'
                    : 'var(--ink-secondary)',
              }}
            >
              {allLabel}
            </button>
          )}
          {itemOptions.map((item) => {
            const isActive = selectedItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(isActive ? null : item.id)}
                aria-pressed={isActive}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                style={{
                  borderColor: isActive
                    ? 'var(--accent-champagne)'
                    : 'var(--border-hairline)',
                  backgroundColor: isActive
                    ? 'var(--accent-champagne-wash)'
                    : 'var(--bg-surface)',
                  color: isActive
                    ? 'var(--ink-primary)'
                    : 'var(--ink-secondary)',
                }}
              >
                <span
                  dir="ltr"
                  className="font-mono-tech tabular-nums text-[10px] [unicode-bidi:isolate]"
                  style={{ color: 'var(--accent-champagne-ink)' }}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
