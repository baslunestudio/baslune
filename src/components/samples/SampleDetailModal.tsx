import { useEffect } from 'react';
import { ArrowDownRight, Monitor, Smartphone, X } from 'lucide-react';
import { SiteLanguage } from '../../data/siteContent';
import { ENHANCEMENTS_COPY } from '../../data/samples/enhancementsCopy';
import { SAMPLE_GALLERY_COPY } from '../../data/samples/galleryCopy';
import {
  DESIGN_OBJECTIVES,
  SAMPLE_STYLE_LABELS,
  SampleServiceCategory,
  SampleStyleGroup,
} from '../../data/samples/sampleMetadata';
import {
  ContentSampleItem,
  CvSampleItem,
  SocialSampleItem,
  UiSampleItem,
} from '../../data/samples/types';
import { renderCvSheet } from './CvSamplesGallery';
import {
  renderGraphicOverlay,
  SafeSocialPhoto,
  SOCIAL_IMAGE_MAP,
} from './SocialSamplesGallery';
import {
  renderDesktopBody,
  renderMobileBody,
  UI_THEME_MAP,
} from './UiSamplesGallery';

export interface ActiveDetailTarget {
  category: SampleServiceCategory;
  categoryLabel: string;
  item: CvSampleItem | SocialSampleItem | UiSampleItem | ContentSampleItem;
  styleGroup: SampleStyleGroup;
}

interface SampleDetailModalProps {
  target: ActiveDetailTarget | null;
  language: SiteLanguage;
  onClose: () => void;
  onRequestSimilar: (
    category: SampleServiceCategory,
    prefillNote: string
  ) => void;
}

export function SampleDetailModal({
  target,
  language,
  onClose,
  onRequestSimilar,
}: SampleDetailModalProps) {
  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [target, onClose]);

  if (!target) return null;

  const isEnglish = language === 'en';
  const copy = ENHANCEMENTS_COPY[language];
  const galleryCopy = SAMPLE_GALLERY_COPY[language];
  const styleLabel = SAMPLE_STYLE_LABELS[language][target.styleGroup];

  let title = '';
  let subline = '';
  let description = '';
  const sampleIndex = target.item.index;
  const itemId = target.item.id;

  if (target.category === 'cv') {
    const cv = target.item as CvSampleItem;
    title = cv.styleTag;
    subline = `${cv.fullName} · ${cv.role}`;
    description = cv.captionNote;
  } else if (target.category === 'social') {
    const post = target.item as SocialSampleItem;
    title = `${post.brandName} — ${post.industry}`;
    subline = post.headline;
    description = post.captionNote;
  } else if (target.category === 'ui') {
    const ui = target.item as UiSampleItem;
    title = ui.title;
    subline = `${ui.brand} · ${ui.subtitle}`;
    description = ui.captionNote;
  } else {
    const content = target.item as ContentSampleItem;
    title = `${content.brandName} — ${content.campaignTitle}`;
    subline = content.industry;
    description = content.objective;
  }

  const objective =
    DESIGN_OBJECTIVES[language][target.category][itemId] ?? description;

  const prefillText = copy.modal.prefillTemplate
    .replace('{index}', sampleIndex)
    .replace('{title}', title)
    .replace('{category}', target.categoryLabel);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111513]/80 p-3 backdrop-blur-xs sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-detail-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-accent)',
        }}
      >
        {/* Top Modal Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-4 py-4 sm:px-6"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums text-xs font-semibold [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-primary)' }}
              >
                #{sampleIndex}
              </span>
              <span
                className="rounded-lg border px-2.5 py-0.5 text-[10.5px] font-medium"
                style={{
                  borderColor: 'var(--border-accent)',
                  backgroundColor: 'var(--accent-sage-wash)',
                  color: 'var(--accent-primary)',
                }}
              >
                {target.categoryLabel}
              </span>
              <span
                className="font-mono-tech text-[10.5px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {galleryCopy.conceptBadge}
              </span>
            </div>

            <h3
              id="sample-detail-title"
              className={`mt-2 text-base font-semibold sm:text-xl ${
                isEnglish ? 'tracking-[-0.015em]' : ''
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {title}
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {subline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.closeAria}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {/* UI Design Only Mandatory Banner */}
          {target.category === 'ui' && (
            <div
              className="mb-4 rounded-xl border px-4 py-2.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border-accent)',
                backgroundColor: 'var(--sage-surface-wash)',
                color: 'var(--sage-surface-ink)',
              }}
            >
              {galleryCopy.uiOnlyBanner}
            </div>
          )}

          {/* Larger Live Visual Preview */}
          <div
            className="rounded-2xl border p-3.5 sm:p-5"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            {target.category === 'cv' &&
              renderCvSheet(target.item as CvSampleItem)}

            {target.category === 'social' && (() => {
              const post = target.item as SocialSampleItem;
              return (
                <div className="mx-auto max-w-md">
                  <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                    <SafeSocialPhoto
                      src={SOCIAL_IMAGE_MAP[post.id]}
                      alt={`${post.brandName} — ${post.industry}`}
                    />
                    {renderGraphicOverlay(post)}
                  </div>
                </div>
              );
            })()}

            {target.category === 'ui' && (() => {
              const ui = target.item as UiSampleItem;
              const cfg = UI_THEME_MAP[ui.id];
              return (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-8">
                    <div
                      className="mb-2 flex items-center gap-2 text-[11px] font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{galleryCopy.desktopLabel}</span>
                    </div>
                    <div
                      className="overflow-hidden rounded-xl border shadow-sm"
                      style={{
                        borderColor: cfg.dark
                          ? 'rgba(142, 179, 152, 0.25)'
                          : 'rgba(24, 29, 26, 0.14)',
                      }}
                    >
                      <div
                        dir="ltr"
                        className="flex items-center justify-between border-b px-3.5 py-2 [unicode-bidi:isolate]"
                        style={{
                          backgroundColor: cfg.chromeBg,
                          borderColor: cfg.dark
                            ? 'rgba(255,255,255,0.08)'
                            : 'rgba(17,19,21,0.1)',
                        }}
                      >
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[#8EB398]/75" />
                          <span className="h-2 w-2 rounded-full bg-[#9BA3AE]/40" />
                          <span className="h-2 w-2 rounded-full bg-[#9BA3AE]/40" />
                        </div>
                        <span className="font-mono-tech text-[10px]" style={{ color: cfg.chromeText }}>
                          {ui.domain}
                        </span>
                        <span className="w-8" aria-hidden="true" />
                      </div>
                      {renderDesktopBody(ui, cfg)}
                    </div>
                  </div>
                  <div className="mx-auto w-full max-w-[260px] lg:col-span-4 lg:max-w-none">
                    <div
                      className="mb-2 flex items-center gap-2 text-[11px] font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{galleryCopy.mobileLabel}</span>
                    </div>
                    <div
                      className="overflow-hidden rounded-[22px] border-[3px] shadow-sm"
                      style={{ borderColor: cfg.phoneBorder, backgroundColor: cfg.bodyBg }}
                    >
                      <div className="flex justify-center pt-2 pb-1">
                        <span
                          aria-hidden="true"
                          className="h-1 w-12 rounded-full"
                          style={{
                            backgroundColor: cfg.dark
                              ? 'rgba(255,255,255,0.18)'
                              : 'rgba(17,19,21,0.18)',
                          }}
                        />
                      </div>
                      {renderMobileBody(ui, cfg)}
                    </div>
                  </div>
                </div>
              );
            })()}

            {target.category === 'content' && (() => {
              const s = target.item as ContentSampleItem;
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className="rounded-xl border p-3.5"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface)',
                      }}
                    >
                      <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                        {s.toneLabel}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {s.tone}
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
                        {s.pillarsTitle}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {s.pillars.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {s.concepts.map((c, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border p-3.5"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-surface)',
                        }}
                      >
                        <span className="font-mono-tech text-[10px]" style={{ color: 'var(--accent-champagne-ink)' }}>
                          {c.type}
                        </span>
                        <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                          {c.hook}
                        </p>
                        <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                          {c.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Metadata Breakdown: Style, Description & Design Objective */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                {copy.modal.styleLabel}
              </p>
              <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-primary)' }}>
                {styleLabel}
              </p>
            </div>

            <div
              className="rounded-xl border p-3.5 sm:col-span-2"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
                {copy.modal.objectiveLabel}
              </p>
              <p
                className={`mt-1 text-xs ${isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'}`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {objective}
              </p>
            </div>
          </div>

          <div
            className="mt-3 rounded-xl border p-3.5"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <p className="text-[11px] font-semibold" style={{ color: 'var(--accent-champagne-ink)' }}>
              {copy.modal.descriptionLabel}
            </p>
            <p
              className={`mt-1 text-xs ${isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'}`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {description}
            </p>
          </div>
        </div>

        {/* Sticky Modal Footer CTA */}
        <div
          className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <span
            className="text-[11px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {copy.modal.categoryLabel}:{' '}
            <strong style={{ color: 'var(--ink-primary)' }}>{target.categoryLabel}</strong>
          </span>

          <button
            type="button"
            onClick={() => onRequestSimilar(target.category, prefillText)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:w-auto"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-ink)',
            }}
          >
            <span>{copy.modal.requestSimilarCta}</span>
            <ArrowDownRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-90" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
