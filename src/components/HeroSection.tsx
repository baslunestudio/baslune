import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SiteLanguage } from '../data/siteContent';
import { BasluneLogo } from './BasluneLogo';

interface HeroSectionProps {
  language: SiteLanguage;
}

const HERO_COPY: Record<
  SiteLanguage,
  {
    studioLabel: string;
    headline: string;
    description: string;
    primaryCta: string;
  }
> = {
  ku: {
    studioLabel: 'ستۆدیۆی BASLUNE',
    headline: 'تەکنەلۆژیای داهاتوو، بە ئەندازیاریی زیرەک و دیزاینی ورد.',
    description:
      'چارەسەری دیجیتاڵی، وێبسایت، ئەپڵیکەیشن و سیستەمە زیرەکەکان بۆ گەشەی کاروبار.',
    primaryCta: 'بینینی کارەکانمان',
  },
  en: {
    studioLabel: 'BASLUNE STUDIO',
    headline: 'Future technology, shaped with smart engineering and precise design.',
    description:
      'Digital solutions, websites, applications, and intelligent systems built for business growth.',
    primaryCta: 'View Our Work',
  },
  ar: {
    studioLabel: 'استوديو BASLUNE',
    headline: 'تكنولوجيا المستقبل، بهندسة ذكية وتصميم دقيق.',
    description:
      'حلول رقمية ومواقع وتطبيقات وأنظمة ذكية مصممة لنمو الأعمال.',
    primaryCta: 'عرض أعمالنا',
  },
};

export function HeroSection({ language }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const DirectionArrow = language === 'en' ? ArrowRight : ArrowLeft;
  const isRtl = language !== 'en';
  const copy = HERO_COPY[language];

  return (
    <section
      id="top"
      className="relative overflow-hidden py-14 sm:py-20 lg:flex lg:min-h-[calc(100svh-4.25rem)] lg:items-center"
      style={{ backgroundColor: 'var(--band-hero)' }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy + Single Primary Action */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-start"
          >
            <span
              className={`text-xs font-bold tracking-[0.14em] ${
                language === 'en' ? 'font-ltr uppercase' : 'font-rtl'
              }`}
              style={{ color: 'var(--accent-primary)' }}
            >
              {copy.studioLabel}
            </span>

            <h1
              className={`mt-3 text-balance font-extrabold ${
                language === 'en'
                  ? 'text-[clamp(2.1rem,4.2vw,3.65rem)] leading-[1.1] tracking-[-0.03em]'
                  : 'text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.3]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.headline}
            </h1>

            <p
              className={`mt-4 max-w-[520px] text-base sm:text-lg ${
                language === 'en' ? 'leading-[1.68]' : 'leading-[1.88]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {copy.description}
            </p>

            <div className="mt-8">
              <a
                href="#work"
                className="studio-btn group inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary-ink)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <span>{copy.primaryCta}</span>
                <DirectionArrow
                  className={`h-4 w-4 transition-transform duration-200 ease-out ${
                    isRtl
                      ? 'group-hover:-translate-x-1'
                      : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Emblem Stage */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.97 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <div
              className="group relative flex w-full max-w-[420px] items-center justify-center overflow-hidden rounded-[2.25rem] border p-8 sm:p-10"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <rect
                  x="2"
                  y="2"
                  width="396"
                  height="396"
                  rx="34"
                  stroke="var(--accent-sage)"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  pathLength={1000}
                  className="sage-frame-stroke"
                />
              </svg>

              <div className="relative z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <BasluneLogo />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
