import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SiteContent, SiteLanguage } from '../data/siteContent';
import {
  FaqTabKey,
  SERVICE_FAQ_DATA,
} from '../data/samples/serviceFaqData';

interface WorkflowAndFaqProps {
  workflow: SiteContent['pricing']['workflow'];
  faq: SiteContent['pricing']['faq'];
  language: SiteLanguage;
}

const FAQ_TAB_ORDER: FaqTabKey[] = [
  'general',
  'cv',
  'social',
  'ui',
  'content',
];

const WORKFLOW_PASTELS = [
  { bg: 'var(--pastel-lavender)', ink: 'var(--pastel-lavender-ink)' },
  { bg: 'var(--pastel-sky)', ink: 'var(--pastel-sky-ink)' },
  { bg: 'var(--pastel-blush)', ink: 'var(--pastel-blush-ink)' },
  { bg: 'var(--pastel-mint)', ink: 'var(--pastel-mint-ink)' },
  { bg: 'var(--pastel-lavender)', ink: 'var(--pastel-lavender-ink)' },
];

export function WorkflowAndFaq({
  workflow,
  faq,
  language,
}: WorkflowAndFaqProps) {
  const isEnglish = language === 'en';
  const serviceFaqBundle = SERVICE_FAQ_DATA[language];

  const [activeFaqTab, setActiveFaqTab] = useState<FaqTabKey>('general');
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    faq.items[0]?.id ?? null
  );

  const visibleItems =
    activeFaqTab === 'general'
      ? faq.items
      : serviceFaqBundle.itemsByCategory[activeFaqTab];

  const handleTabChange = (tab: FaqTabKey) => {
    setActiveFaqTab(tab);
    const nextList =
      tab === 'general' ? faq.items : serviceFaqBundle.itemsByCategory[tab];
    setOpenFaqId(nextList[0]?.id ?? null);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mt-6 space-y-10 sm:space-y-12">
      {/* 5-Step Project Workflow: Request → Discussion → Design → Review → Delivery */}
      <div>
        <div className="flex items-center gap-3">
          <span
            className="h-0.5 w-8 shrink-0 rounded-full"
            style={{ backgroundColor: 'var(--accent-champagne)' }}
            aria-hidden="true"
          />
          <span
            className="text-xs font-semibold"
            style={{ color: 'var(--accent-champagne-ink)' }}
          >
            {workflow.kicker}
          </span>
        </div>

        <h3
          className={`mt-3 text-balance font-semibold ${
            isEnglish
              ? 'text-xl sm:text-2xl leading-[1.25] tracking-[-0.02em]'
              : 'text-xl sm:text-2xl leading-[1.4]'
          }`}
          style={{ color: 'var(--ink-primary)' }}
        >
          {workflow.title}
        </h3>

        <ol className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {workflow.steps.map((step, idx) => {
            const isLast = idx === workflow.steps.length - 1;
            const tone = WORKFLOW_PASTELS[idx % WORKFLOW_PASTELS.length];
            return (
              <li
                key={step.index}
                className="studio-card relative flex flex-col rounded-2xl border p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="font-mono-tech tabular-nums inline-flex h-7 min-w-[2.25rem] items-center justify-center rounded-lg px-2 text-xs font-semibold tracking-[0.14em] [unicode-bidi:isolate]"
                    style={{
                      backgroundColor: tone.bg,
                      color: tone.ink,
                    }}
                  >
                    {step.index}
                  </span>
                  {!isLast && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 shrink-0 rtl:rotate-180 lg:block"
                      style={{ color: 'var(--ink-muted)' }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h4
                  className={`mt-3.5 text-sm font-semibold sm:text-base ${
                    isEnglish ? 'leading-[1.35]' : 'leading-[1.5]'
                  }`}
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {step.title}
                </h4>

                <p
                  className={`mt-1.5 text-xs ${
                    isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
                  }`}
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {step.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Interactive General + Service-Specific FAQ Section */}
      <div
        id="pricing-faq"
        className="studio-card rounded-[24px] border p-5 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span
                className="h-0.5 w-8 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--accent-champagne)' }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-champagne-ink)' }}
              >
                {faq.kicker}
              </span>
            </div>

            <h3
              className={`mt-3 text-balance font-semibold ${
                isEnglish
                  ? 'text-xl sm:text-2xl leading-[1.25] tracking-[-0.02em]'
                  : 'text-xl sm:text-2xl leading-[1.4]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {faq.title}
            </h3>

            <p
              className={`mt-2 text-xs sm:text-sm ${
                isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {faq.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8">
            {/* Service-Specific FAQ Category Filter Tabs */}
            <div
              role="tablist"
              aria-label={faq.title}
              className="mb-4 flex flex-wrap gap-1.5 sm:gap-2"
            >
              {FAQ_TAB_ORDER.map((tabKey) => {
                const isSelected = activeFaqTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleTabChange(tabKey)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border px-3.5 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:text-xs"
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
                    {serviceFaqBundle.tabs[tabKey]}
                  </button>
                );
              })}
            </div>

            <div
              className="divide-y border-t"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {visibleItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-answer`}
                      className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-start transition-colors hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                    >
                      <span
                        className={`text-sm font-semibold sm:text-[15px] ${
                          isEnglish ? 'leading-[1.45]' : 'leading-[1.65]'
                        }`}
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        style={{ color: 'var(--accent-champagne-ink)' }}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div id={`${item.id}-answer`} className="pb-4">
                        <p
                          className={`text-xs sm:text-sm ${
                            isEnglish ? 'leading-[1.7]' : 'leading-[1.88]'
                          }`}
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
