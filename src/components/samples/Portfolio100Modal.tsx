import { useEffect } from 'react';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { SiteLanguage } from '../../data/siteContent';
import {
  PORTFOLIO_100_COPY,
  Portfolio100DesignItem,
} from '../../data/samples/portfolio100Data';
import { Portfolio100Artwork } from './Portfolio100Renderer';

interface Portfolio100ModalProps {
  item: Portfolio100DesignItem | null;
  language: SiteLanguage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (item: Portfolio100DesignItem, prefillText: string) => void;
}

export function Portfolio100Modal({
  item,
  language,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
}: Portfolio100ModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') {
        if (language === 'en') onPrev();
        else onNext();
      } else if (e.key === 'ArrowRight') {
        if (language === 'en') onNext();
        else onPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, language, onClose, onPrev, onNext]);

  if (!item) return null;

  const isEnglish = language === 'en';
  const copy = PORTFOLIO_100_COPY[language];
  const disciplineLabel =
    item.collection === 'graphic'
      ? copy.graphicDisciplines[
          item.discipline as keyof typeof copy.graphicDisciplines
        ]
      : copy.socialDisciplines[
          item.discipline as keyof typeof copy.socialDisciplines
        ];
  const collectionLabel =
    item.collection === 'graphic' ? copy.tabs.graphic50 : copy.tabs.social50;

  const prefillText = copy.modal.prefillTemplate
    .replace('{code}', item.code)
    .replace('{title}', item.title[language]);

  const PrevIcon = isEnglish ? ChevronLeft : ChevronRight;
  const NextIcon = isEnglish ? ChevronRight : ChevronLeft;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111513]/82 p-3 backdrop-blur-xs sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio100-modal-title"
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
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums font-bold [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-primary)' }}
              >
                {item.code}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                ·
              </span>
              <span className="font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                {collectionLabel}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                ·
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>{disciplineLabel}</span>
            </div>

            <h3
              id="portfolio100-modal-title"
              className={`mt-1.5 text-base font-extrabold sm:text-xl ${
                isEnglish ? 'tracking-[-0.015em]' : ''
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {item.title[language]}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label={copy.modal.prevDesign}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-10 sm:w-10"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--ink-primary)',
              }}
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={copy.modal.nextDesign}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-10 sm:w-10"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--ink-primary)',
              }}
            >
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.modal.closeAria}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-10 sm:w-10"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--ink-primary)',
              }}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          <div
            className="rounded-2xl border p-3.5 sm:p-6"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <Portfolio100Artwork
              item={item}
              language={language}
              previewMode="modal"
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <p className="text-[11px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                {copy.modal.styleLabel}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {item.visualStyle[language]}
              </p>
            </div>

            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <p className="text-[11px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                {copy.modal.formatLabel}
              </p>
              <p dir="ltr" className="font-mono-tech mt-1 text-xs font-semibold [unicode-bidi:isolate]" style={{ color: 'var(--ink-primary)' }}>
                {item.formatSpec}
              </p>
            </div>

            <div
              className="rounded-xl border p-3.5"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <p className="text-[11px] font-bold" style={{ color: 'var(--accent-primary)' }}>
                {copy.modal.logoPlacementLabel}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {copy.placementLabels[item.logoPlacement]}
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
            <p className="text-[11px] font-bold" style={{ color: 'var(--accent-primary)' }}>
              {copy.modal.conceptLabel}
            </p>
            <p
              className={`mt-1 text-xs ${isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'}`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {item.concept[language]}
            </p>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div
          className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            {item.subject[language]}
          </span>

          <button
            type="button"
            onClick={() => onRequestSimilar(item, prefillText)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:w-auto"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-ink)',
            }}
          >
            <span>{copy.modal.requestSimilar}</span>
            <ArrowDownRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-90" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
