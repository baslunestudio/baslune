import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SiteContent, SiteLanguage } from '../data/siteContent';
import {
  SampleCategoryId,
  SampleTabValue,
  ServiceSamplesPanel,
} from './ServiceSamplesPanel';
import {
  CollectionFilterTab,
  Portfolio100Gallery,
} from './samples/Portfolio100Gallery';

export type SamplesPageSectionTab = 'portfolio100' | 'concepts40';

interface AllSamplesPageProps {
  pricingCopy: SiteContent['pricing'];
  language: SiteLanguage;
  initialViewTab?: SamplesPageSectionTab;
  initial100Filter?: CollectionFilterTab;
  onBackHome: () => void;
  onRequestSimilar: (
    categoryId: SampleCategoryId,
    prefillNote?: string
  ) => void;
}

const ALL_SAMPLES_PAGE_COPY: Record<
  SiteLanguage,
  {
    backLabel: string;
    countNote: string;
    tab100: string;
    tab40: string;
  }
> = {
  ku: {
    backLabel: 'گەڕانەوە بۆ پەڕەی سەرەکی',
    countNote: '١٠٠ دیزاینی براند (٥٠ گرافیک + ٥٠ سۆشیال) · ٤٠ نموونەی خزمەتگوزاری',
    tab100: 'کۆمەڵەی ١٠٠ دیزاین (٥٠ گرافیک · ٥٠ سۆشیال)',
    tab40: '٤٠ نموونەی خزمەتگوزاری (CV · سۆشیال · UI · ناوەڕۆک)',
  },
  en: {
    backLabel: 'Back to Studio Home',
    countNote: '100 Brand Designs (50 Graphic + 50 Social) · 40 Service Concepts',
    tab100: '100 Brand Designs (50 Graphic · 50 Social)',
    tab40: '40 Service Concepts (CV · Social · UI · Content)',
  },
  ar: {
    backLabel: 'العودة إلى الرئيسية',
    countNote: '١٠٠ تصميم علامة (٥٠ جرافيك + ٥٠ سوشيال) · ٤٠ نموذج خدمة',
    tab100: 'مجموعة الـ ١٠٠ تصميم (٥٠ جرافيك · ٥٠ سوشيال)',
    tab40: '٤٠ نموذج خدمة (سيرة ذاتية · سوشيال · واجهات · محتوى)',
  },
};

export function AllSamplesPage({
  pricingCopy,
  language,
  initialViewTab = 'portfolio100',
  initial100Filter = 'all',
  onBackHome,
  onRequestSimilar,
}: AllSamplesPageProps) {
  const [sectionTab, setSectionTab] =
    useState<SamplesPageSectionTab>(initialViewTab);
  const [activeCategory, setActiveCategory] = useState<SampleTabValue>('all');
  const pageCopy = ALL_SAMPLES_PAGE_COPY[language];
  const BackIcon = language === 'en' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setSectionTab(initialViewTab);
  }, [initialViewTab]);

  return (
    <section
      aria-label={pricingCopy.samplesSectionTitle}
      className="min-h-screen py-10 sm:py-14"
      style={{ backgroundColor: 'var(--band-showcase)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="studio-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            <BackIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{pageCopy.backLabel}</span>
          </button>

          <span
            className="font-mono-tech text-xs font-semibold"
            style={{ color: 'var(--ink-muted)' }}
          >
            {pageCopy.countNote}
          </span>
        </div>

        {/* Top-Level Collection Mode Selector */}
        <div className="mb-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSectionTab('portfolio100')}
            aria-pressed={sectionTab === 'portfolio100'}
            className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-full border px-5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor:
                sectionTab === 'portfolio100'
                  ? 'var(--accent-primary)'
                  : 'var(--border-hairline)',
              backgroundColor:
                sectionTab === 'portfolio100'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-surface)',
              color:
                sectionTab === 'portfolio100'
                  ? 'var(--accent-primary-ink)'
                  : 'var(--ink-secondary)',
            }}
          >
            {pageCopy.tab100}
          </button>

          <button
            type="button"
            onClick={() => setSectionTab('concepts40')}
            aria-pressed={sectionTab === 'concepts40'}
            className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-full border px-5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor:
                sectionTab === 'concepts40'
                  ? 'var(--accent-primary)'
                  : 'var(--border-hairline)',
              backgroundColor:
                sectionTab === 'concepts40'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-surface)',
              color:
                sectionTab === 'concepts40'
                  ? 'var(--accent-primary-ink)'
                  : 'var(--ink-secondary)',
            }}
          >
            {pageCopy.tab40}
          </button>
        </div>

        {sectionTab === 'portfolio100' ? (
          <Portfolio100Gallery
            key={initial100Filter}
            language={language}
            initialCollection={initial100Filter}
            onRequestSimilar={(cat, prefillNote) =>
              onRequestSimilar(cat, prefillNote)
            }
          />
        ) : (
          <ServiceSamplesPanel
            copy={pricingCopy}
            language={language}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onRequestSimilar={(cat, prefillNote) =>
              onRequestSimilar(cat, prefillNote)
            }
          />
        )}
      </div>
    </section>
  );
}
