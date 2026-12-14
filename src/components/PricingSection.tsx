import { SiteContent, SiteLanguage } from '../data/siteContent';

interface PricingSectionProps {
  copy: SiteContent['pricing'];
  language: SiteLanguage;
}

const SECTION_HEADING: Record<SiteLanguage, string> = {
  ku: 'خزمەتگوزارییەکانمان',
  en: 'Our Services',
  ar: 'خدماتنا',
};

const PRICING_NOTE: Record<SiteLanguage, string> = {
  ku: 'نرخی کۆتایی بەپێی قەبارە و وردەکارییەکانی پڕۆژە دیاری دەکرێت.',
  en: 'Final pricing is determined based on project scope and details.',
  ar: 'يتم تحديد السعر النهائي وفقاً لحجم المشروع وتفاصيله.',
};

export function PricingSection({ copy, language }: PricingSectionProps) {
  const isEnglish = language === 'en';

  return (
    <section
      id="pricing"
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-pricing)' }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        <h2
          className={`text-balance font-extrabold ${
            isEnglish
              ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
              : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
          }`}
          style={{ color: 'var(--ink-primary)' }}
        >
          {SECTION_HEADING[language]}
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2">
          {copy.categories.map((category) => (
            <div key={category.id}>
              <h3
                className={`border-b pb-2.5 font-bold ${
                  isEnglish
                    ? 'text-base sm:text-lg leading-[1.3]'
                    : 'text-base sm:text-lg leading-[1.45]'
                }`}
                style={{
                  color: 'var(--ink-primary)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                {category.title}
              </h3>

              <ul
                className="divide-y"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {category.packages.map((pkg) => (
                  <li
                    key={pkg.id}
                    className="flex items-baseline justify-between gap-4 py-3"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span
                      className="text-sm sm:text-[15px] font-medium"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {pkg.name}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono-tech shrink-0 tabular-nums text-sm sm:text-[15px] font-bold [unicode-bidi:isolate]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {pkg.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          className={`mt-8 text-xs sm:text-[13px] ${
            isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
          }`}
          style={{ color: 'var(--ink-muted)' }}
        >
          {PRICING_NOTE[language]}
        </p>
      </div>

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
