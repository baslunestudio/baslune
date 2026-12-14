import { Maximize2, Sparkles } from 'lucide-react';
import { ContentSampleItem } from '../../data/samples/types';

interface ContentSamplesGalleryProps {
  items: ContentSampleItem[];
  conceptBadge: string;
  isEnglish: boolean;
  inspectLabel?: string;
  onInspect?: (item: ContentSampleItem) => void;
}

export function ContentSamplesGallery({
  items,
  conceptBadge,
  isEnglish,
  inspectLabel,
  onInspect,
}: ContentSamplesGalleryProps) {
  return (
    <div className="space-y-6">
      {items.map((strategy) => (
        <article
          key={strategy.id}
          className="studio-card rounded-2xl border p-4 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {/* Strategy Brief Header */}
          <div
            className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-start sm:justify-between"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  dir="ltr"
                  className="font-mono-tech tabular-nums text-[11px] font-semibold [unicode-bidi:isolate]"
                  style={{ color: 'var(--accent-champagne-ink)' }}
                >
                  #{strategy.index}
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {strategy.industry}
                </span>
              </div>

              <div className="mt-1.5 flex items-center gap-2">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: 'var(--accent-champagne-ink)' }}
                  aria-hidden="true"
                />
                <span
                  dir="ltr"
                  className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] [unicode-bidi:isolate]"
                  style={{ color: 'var(--accent-champagne-ink)' }}
                >
                  {strategy.brandName}
                </span>
              </div>

              <h4
                className="mt-1 text-base font-semibold sm:text-lg"
                style={{ color: 'var(--ink-primary)' }}
              >
                {strategy.campaignTitle}
              </h4>
            </div>

            <span
              className="inline-flex w-fit shrink-0 items-center rounded-lg border px-2.5 py-1 text-[10.5px] font-medium"
              style={{
                borderColor: 'var(--border-champagne)',
                backgroundColor: 'var(--accent-champagne-wash)',
                color: 'var(--accent-champagne-ink)',
              }}
            >
              {conceptBadge}
            </span>
          </div>

          {/* Objective, Tone & Content Pillars */}
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                {strategy.objectiveLabel}
              </p>
              <p
                className={`mt-1 text-xs ${isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'}`}
                style={{ color: 'var(--ink-secondary)' }}
              >
                {strategy.objective}
              </p>
            </div>

            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                {strategy.toneLabel}
              </p>
              <p
                className={`mt-1 text-xs ${isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'}`}
                style={{ color: 'var(--ink-secondary)' }}
              >
                {strategy.tone}
              </p>
            </div>

            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                {strategy.pillarsTitle}
              </p>
              <ul
                className="mt-1 space-y-1 text-xs"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {strategy.pillars.map((pillar, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-champagne-ink)' }}
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2 Sample Post Concepts + Ready Captions */}
          <div className="mt-4">
            <h5
              className="mb-2.5 text-xs font-semibold sm:text-sm"
              style={{ color: 'var(--ink-primary)' }}
            >
              {strategy.conceptsTitle}
            </h5>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {strategy.concepts.map((concept, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border p-3.5"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <span
                    className="font-mono-tech text-[10.5px] font-medium"
                    style={{ color: 'var(--accent-champagne-ink)' }}
                  >
                    {concept.type}
                  </span>
                  <p
                    className={`mt-1 text-xs font-semibold sm:text-[13.5px] ${
                      isEnglish ? 'leading-[1.5]' : 'leading-[1.7]'
                    }`}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {concept.hook}
                  </p>
                  <p
                    className={`mt-1.5 border-s-2 ps-2.5 text-xs ${
                      isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
                    }`}
                    style={{
                      borderColor: 'var(--border-champagne)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {concept.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Sample Weekly Calendar */}
          <div
            className="mt-4 rounded-xl border p-3.5 sm:p-4"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <h5
              className="mb-2.5 text-xs font-semibold sm:text-sm"
              style={{ color: 'var(--ink-primary)' }}
            >
              {strategy.calendarTitle}
            </h5>

            {/* Desktop Table */}
            <div className="hidden sm:block">
              <table className="w-full border-collapse text-start text-xs">
                <thead>
                  <tr
                    className="border-b text-[11px]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--accent-champagne-ink)',
                    }}
                  >
                    <th className="py-2 pe-4 text-start font-semibold">{strategy.calendarColumns.day}</th>
                    <th className="py-2 pe-4 text-start font-semibold">{strategy.calendarColumns.format}</th>
                    <th className="py-2 pe-4 text-start font-semibold">{strategy.calendarColumns.pillar}</th>
                    <th className="py-2 text-start font-semibold">{strategy.calendarColumns.goal}</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                  {strategy.calendarRows.map((row, idx) => (
                    <tr key={idx} style={{ borderColor: 'var(--border-hairline)' }}>
                      <td className="py-2 pe-4 font-medium" style={{ color: 'var(--ink-primary)' }}>{row.day}</td>
                      <td className="py-2 pe-4" style={{ color: 'var(--ink-secondary)' }}>{row.format}</td>
                      <td className="py-2 pe-4" style={{ color: 'var(--ink-secondary)' }}>{row.pillar}</td>
                      <td className="py-2" style={{ color: 'var(--ink-muted)' }}>{row.goal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="space-y-2 sm:hidden">
              {strategy.calendarRows.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border p-2.5 text-xs"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>{row.day}</span>
                    <span className="text-[11px]" style={{ color: 'var(--accent-champagne-ink)' }}>{row.format}</span>
                  </div>
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                    {row.pillar} · {row.goal}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {onInspect && inspectLabel && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => onInspect(strategy)}
                className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-[11px] font-semibold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                style={{
                  borderColor: 'var(--border-champagne)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{inspectLabel}</span>
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
