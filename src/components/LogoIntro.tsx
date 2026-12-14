import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SiteLanguage } from '../data/siteContent';
import { BasluneMark } from './BasluneLogo';

interface LogoIntroProps {
  language: SiteLanguage;
  onComplete: () => void;
}

const SKIP_LABELS: Record<SiteLanguage, string> = {
  ku: 'تێپەڕاندن',
  en: 'Skip',
  ar: 'تخطي',
};

const STUDIO_TAGLINE: Record<SiteLanguage, string> = {
  ku: 'ستۆدیۆی دیزاین و تەکنەلۆژیا',
  en: 'CREATIVE TECHNOLOGY STUDIO',
  ar: 'استوديو التصميم والتقنية',
};

export function LogoIntro({ language, onComplete }: LogoIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(quickTimer);
    }

    const fadeTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1250);

    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, 1720);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(finishTimer);
    };
  }, [prefersReducedMotion, onComplete]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setExiting(true);
        window.setTimeout(onComplete, 220);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 220);
  };

  return (
    <motion.div
      aria-label="BASLUNE Studio Introduction"
      role="dialog"
      aria-modal="false"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--ink-primary)',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      {/* Subtle Horizontal Sage Hairline Sweep Behind Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
      >
        <div className="sage-hairline-track mx-auto max-w-3xl opacity-60">
          <div className="sage-hairline-beam" />
        </div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Architectural Emblem Circle with Subtle Sage Stroke Draw */}
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <svg
            viewBox="0 0 140 140"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="65"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            <motion.circle
              cx="70"
              cy="70"
              r="65"
              stroke="var(--accent-primary)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              transform="rotate(-90 70 70)"
            />
          </svg>

          <div
            className="flex h-20 w-20 items-center justify-center rounded-full shadow-sm sm:h-24 sm:w-24"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <BasluneMark className="h-12 w-12 sm:h-14 sm:w-14" />
          </div>
        </div>

        {/* Crisp BASLUNE Wordmark */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          dir="ltr"
          className="mt-7 font-ltr text-2xl font-bold tracking-[0.38em] sm:text-3xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          BASLUNE
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className={`mt-2.5 text-xs font-medium tracking-[0.16em] ${
            language === 'en' ? 'font-ltr uppercase' : 'font-rtl'
          }`}
          style={{ color: 'var(--ink-muted)' }}
        >
          {STUDIO_TAGLINE[language]}
        </motion.p>
      </motion.div>

      <button
        type="button"
        onClick={handleSkip}
        className="mt-10 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border px-5 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--ink-secondary)',
        }}
      >
        {SKIP_LABELS[language]}
      </button>
    </motion.div>
  );
}
