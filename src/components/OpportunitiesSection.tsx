import { ArrowLeft, ArrowRight, Briefcase, Compass, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SiteLanguage } from '../data/siteContent';
import { OPPORTUNITIES_COPY } from '../data/portfolioProfileData';

interface OpportunitiesSectionProps {
  language: SiteLanguage;
  onContactClick: () => void;
}

const ITEM_ICONS = {
  'full-time': Briefcase,
  freelance: Compass,
  collaboration: Sparkles,
} as const;

export function OpportunitiesSection({
  language,
  onContactClick,
}: OpportunitiesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isEnglish = language === 'en';
  const DirectionArrow = isEnglish ? ArrowRight : ArrowLeft;
  const copy = OPPORTUNITIES_COPY[language];

  return (
    <section
      id="opportunities"
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-services)' }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span
                className="text-xs font-bold"
                style={{ color: 'var(--accent-primary)' }}
              >
                {copy.kicker}
              </span>
              <h2
                className={`mt-2 text-balance font-extrabold ${
                  isEnglish
                    ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                    : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {copy.title}
              </h2>
              <p
                className={`mt-2.5 text-sm sm:text-base ${
                  isEnglish ? 'leading-[1.68]' : 'leading-[1.88]'
                }`}
                style={{ color: 'var(--ink-secondary)' }}
              >
                {copy.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onContactClick}
              className="studio-btn group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-full px-7 py-2.5 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:self-end"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-primary-ink)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <span>{copy.contactCta}</span>
              <DirectionArrow
                className={`h-4 w-4 transition-transform duration-200 ease-out ${
                  isEnglish
                    ? 'group-hover:translate-x-1'
                    : 'group-hover:-translate-x-1'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
            {copy.items.map((item) => {
              const Icon = ITEM_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="group border-t pt-5 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span
                        dir="ltr"
                        className="font-mono-tech text-xs font-semibold tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {item.index}
                      </span>
                      <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                        —
                      </span>
                      <h3
                        className="text-base font-extrabold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <Icon
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={`mt-2.5 text-sm ${
                      isEnglish ? 'leading-[1.64]' : 'leading-[1.82]'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
