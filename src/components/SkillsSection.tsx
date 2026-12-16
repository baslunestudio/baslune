import { Code2, Cpu, Layers, Palette, Share2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SiteLanguage } from '../data/siteContent';
import {
  SKILLS_SECTION_COPY,
  SkillCategoryItem,
} from '../data/portfolioProfileData';

interface SkillsSectionProps {
  language: SiteLanguage;
}

const CATEGORY_ICONS: Record<SkillCategoryItem['id'], typeof Palette> = {
  'graphic-design': Palette,
  'social-media': Share2,
  'ui-ux': Layers,
  'web-dev': Code2,
  'ai-automation': Cpu,
};

export function SkillsSection({ language }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isEnglish = language === 'en';
  const copy = SKILLS_SECTION_COPY[language];

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-skills)' }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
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
                  : 'text-[clamp(1.6rem,2.85vw,2.25rem)] leading-[1.32]'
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

          {/* 5-Category Architectural Grid — Clean Typographic Lists, Zero Fake Percentages */}
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {copy.categories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isFullRow =
                copy.categories.length % 2 === 1 &&
                idx === copy.categories.length - 1;
              return (
                <div
                  key={category.id}
                  className={`group border-t pt-5 transition-colors duration-200 hover:border-[var(--accent-primary)] ${
                    isFullRow ? 'md:col-span-2' : ''
                  }`}
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`flex flex-wrap items-baseline gap-2 font-extrabold ${
                        isEnglish
                          ? 'text-base sm:text-lg leading-[1.3]'
                          : 'text-base sm:text-lg leading-[1.45]'
                      }`}
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span
                        dir="ltr"
                        className="font-mono-tech text-xs font-semibold tabular-nums sm:text-sm"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {category.index}
                      </span>
                      <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                        —
                      </span>
                      <span>{category.title}</span>
                    </h3>

                    <Icon
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                  </div>

                  <ul
                    className={`mt-4 border-t ${
                      isFullRow
                        ? 'grid grid-cols-1 gap-x-10 md:grid-cols-2'
                        : 'divide-y'
                    }`}
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {category.items.map((skillName) => (
                      <li
                        key={skillName}
                        className={`py-2.5 text-sm font-medium ${
                          isFullRow ? 'border-b' : ''
                        } ${isEnglish ? 'leading-[1.55]' : 'leading-[1.75]'}`}
                        style={{
                          color: 'var(--ink-secondary)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        {skillName}
                      </li>
                    ))}
                  </ul>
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
