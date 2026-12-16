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
    primaryName: string;
    latinName?: string;
    roleTitle: string;
    founderLine: string;
    intro: string;
    primaryCta: string;
  }
> = {
  ku: {
    primaryName: 'عبدالباسط شوان کریم',
    latinName: 'Abdulbasit Shwan Karem',
    roleTitle: 'دیزاینەری دیجیتاڵی و گەشەپێدەری وێب بە یارمەتیی AI',
    founderLine: 'دامەزرێنەر — ستۆدیۆی BASLUNE · Digital Designer & AI-Assisted Web Developer',
    intro:
      'پڕۆژە دیجیتاڵییەکان لە ئاڕاستەکردنی داهێنەرانە و بڕیارەکانی دیزاینەوە تا ڕەوتی AI-Assisted، جێبەجێکردن، تاقیکردنەوە و وردکردنەوەی کۆتایی پەرەپێدەدەم.',
    primaryCta: 'بینینی پڕۆژەکان',
  },
  en: {
    primaryName: 'Abdulbasit Shwan Karem',
    roleTitle: 'Digital Designer & AI-Assisted Web Developer',
    founderLine: 'Founder — BASLUNE Studio',
    intro:
      'I develop digital projects through creative direction, deliberate design decisions, AI-assisted workflows, frontend implementation, testing, and iterative refinement.',
    primaryCta: 'View Selected Work',
  },
  ar: {
    primaryName: 'عبدالباسط شوان كريم',
    latinName: 'Abdulbasit Shwan Karem',
    roleTitle: 'مصمم رقمي ومطور ويب بمساعدة الذكاء الاصطناعي',
    founderLine: 'المؤسس — استوديو BASLUNE · Digital Designer & AI-Assisted Web Developer',
    intro:
      'أطوّر المشاريع الرقمية عبر التوجيه الإبداعي والقرارات التصميمية وسير العمل المدعوم بالذكاء الاصطناعي والتنفيذ والاختبار والتحسين المستمر.',
    primaryCta: 'استعراض الأعمال',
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
      className="relative overflow-hidden py-12 sm:py-16 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center"
      style={{ backgroundColor: 'var(--band-hero)' }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Personal Portfolio Identity + Concise Intro */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-start"
          >
            <p
              className={`text-xs font-bold tracking-[0.08em] ${
                language === 'en' ? 'font-ltr uppercase' : 'font-rtl'
              }`}
              style={{ color: 'var(--accent-primary)' }}
            >
              {copy.founderLine}
            </p>

            <h1
              className={`mt-3 text-balance font-extrabold ${
                language === 'en'
                  ? 'text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em]'
                  : 'text-[clamp(2rem,4vw,3.15rem)] leading-[1.22]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.primaryName}
            </h1>

            {copy.latinName && (
              <p
                dir="ltr"
                className="font-ltr mt-1.5 text-sm font-semibold tracking-[0.06em] sm:text-base [unicode-bidi:isolate]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {copy.latinName}
              </p>
            )}

            <p
              className={`mt-3 text-base font-bold sm:text-xl ${
                language === 'en' ? 'leading-[1.35]' : 'leading-[1.55]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.roleTitle}
            </p>

            <p
              className={`mt-3 max-w-[540px] text-sm sm:text-base ${
                language === 'en' ? 'leading-[1.68]' : 'leading-[1.86]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {copy.intro}
            </p>

            <div className="mt-7">
              <a
                href="#work"
                className="studio-btn group inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-2.5 text-sm font-extrabold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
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

          {/* Official Unmodified BASLUNE Emblem Stage */}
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
              className="group relative flex w-full max-w-[400px] items-center justify-center overflow-hidden rounded-[2.25rem] border p-8 sm:p-10"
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
