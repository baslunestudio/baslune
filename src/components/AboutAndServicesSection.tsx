import {
  Compass,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ServiceItem, SiteContent, SiteLanguage } from '../data/siteContent';

interface AboutAndServicesSectionProps {
  aboutCopy: SiteContent['about'];
  servicesCopy: SiteContent['services'];
  language: SiteLanguage;
}

const SECTION_COPY: Record<
  SiteLanguage,
  {
    mainHeading: string;
    servicesHeading: string;
  }
> = {
  ku: {
    mainHeading: 'ڕێبازی کار و بوارەکانی ستۆدیۆی BASLUNE',
    servicesHeading: 'بوارەکانی کارکردن',
  },
  en: {
    mainHeading: 'Workflow & Practice — BASLUNE Studio',
    servicesHeading: 'Focus Areas',
  },
  ar: {
    mainHeading: 'منهجية العمل ومجالات BASLUNE Studio',
    servicesHeading: 'مجالات التركيز',
  },
};

const PRINCIPLE_ICONS = [Compass, SlidersHorizontal, ShieldCheck] as const;

const SERVICE_ICONS: Record<ServiceItem['id'], typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  ai: Cpu,
  systems: Layers,
};

export function AboutAndServicesSection({
  aboutCopy,
  servicesCopy,
  language,
}: AboutAndServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isEnglish = language === 'en';
  const copy = SECTION_COPY[language];

  return (
    <section
      id="about-services"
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
          {/* Main Unified Section Heading + About Intro */}
          <div className="max-w-2xl">
            <h2
              className={`text-balance font-extrabold ${
                isEnglish
                  ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                  : 'text-[clamp(1.6rem,2.85vw,2.25rem)] leading-[1.32]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.mainHeading}
            </h2>

            <h3
              className="mt-5 text-sm font-extrabold sm:text-base"
              style={{ color: 'var(--accent-primary)' }}
            >
              {aboutCopy.title}
            </h3>

            <p
              className={`mt-2 text-sm sm:text-base ${
                isEnglish ? 'leading-[1.7]' : 'leading-[1.88]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {aboutCopy.lead}
            </p>
          </div>

          {/* Three Compact Principles — Horizontal 3 Columns on Desktop */}
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-3">
            {aboutCopy.principles.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
              return (
                <div
                  key={principle.label}
                  className="border-t pt-4 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <h4
                      className="text-sm font-extrabold sm:text-base"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {principle.label}
                    </h4>
                  </div>
                  <p
                    className={`mt-1.5 text-sm ${
                      isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {principle.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Technology Services — Clean 2x2 Grid on Desktop */}
          <div
            className="mt-12 border-t pt-9"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <h3
              className="text-sm font-extrabold sm:text-base"
              style={{ color: 'var(--accent-primary)' }}
            >
              {copy.servicesHeading}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
              {servicesCopy.items.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.id];
                const indexNum = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={service.id}
                    className="group border-t pt-4 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4
                        className={`flex flex-wrap items-baseline gap-1.5 font-extrabold ${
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
                          {indexNum}
                        </span>
                        <span
                          aria-hidden="true"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          —
                        </span>
                        <span>{service.title}</span>
                      </h4>

                      <Icon
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ color: 'var(--accent-primary)' }}
                        aria-hidden="true"
                      />
                    </div>

                    <p
                      className={`mt-2 text-sm ${
                        isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
