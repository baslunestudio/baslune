import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  SiteContent,
  SiteLanguage,
  SiteTheme,
} from '../data/siteContent';
import { BasluneMark } from './BasluneLogo';

interface NavbarProps {
  copy: SiteContent['nav'];
  language: SiteLanguage;
  onChangeLanguage: (lang: SiteLanguage) => void;
  theme: SiteTheme;
  onToggleTheme: () => void;
  activeSection?: string;
  viewMode?: 'home' | 'samples';
  onNavigateHome?: (hash?: string) => void;
}

const NAV_LINKS_COPY: Record<
  SiteLanguage,
  {
    skills: string;
    work: string;
    portfolio: string;
    contact: string;
    backToStudio: string;
  }
> = {
  ku: {
    skills: 'تواناکان',
    work: 'پڕۆژەکان',
    portfolio: 'پۆرتفۆلیۆ',
    contact: 'پەیوەندی',
    backToStudio: 'گەڕانەوە بۆ ستۆدیۆ',
  },
  en: {
    skills: 'Skills',
    work: 'Projects',
    portfolio: 'Portfolio',
    contact: 'Contact',
    backToStudio: 'Back to Studio',
  },
  ar: {
    skills: 'المهارات',
    work: 'المشاريع',
    portfolio: 'المعرض',
    contact: 'تواصل',
    backToStudio: 'العودة للاستوديو',
  },
};

export function Navbar({
  copy,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  activeSection = 'top',
  viewMode = 'home',
  onNavigateHome,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const labels = NAV_LINKS_COPY[language];
  const BackArrow = language === 'en' ? ArrowLeft : ArrowRight;

  const navLinks = [
    {
      id: 'skills',
      href: '#skills',
      label: labels.skills,
      matches: ['skills'],
    },
    {
      id: 'work',
      href: '#work',
      label: labels.work,
      matches: ['work'],
    },
    {
      id: 'graphic-portfolio',
      href: '#graphic-portfolio',
      label: labels.portfolio,
      matches: ['graphic-portfolio', 'social-portfolio'],
    },
    {
      id: 'contact',
      href: '#contact',
      label: labels.contact,
      matches: ['contact'],
    },
  ];

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [viewMode]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (viewMode === 'samples' && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  const handleCycleLanguage = () => {
    const order: SiteLanguage[] = ['ku', 'en', 'ar'];
    const next = order[(order.indexOf(language) + 1) % order.length];
    onChangeLanguage(next);
  };

  const currentLangShort =
    language === 'ku' ? 'کوردی' : language === 'en' ? 'EN' : 'عربي';

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200"
      style={{
        backgroundColor:
          theme === 'dark'
            ? 'rgba(17, 21, 19, 0.9)'
            : 'rgba(247, 245, 238, 0.92)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          dir="ltr"
          onClick={(e) => handleNavClick(e, '#top')}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-1 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <BasluneMark className="h-5 w-5" />
          </span>
          <span
            className="font-ltr text-base font-extrabold tracking-[0.24em] sm:text-[17px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            BASLUNE
          </span>
        </a>

        {/* Desktop Links */}
        {viewMode === 'samples' ? (
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => onNavigateHome?.('#graphic-portfolio')}
              className="studio-btn inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <BackArrow className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{labels.backToStudio}</span>
            </button>
          </div>
        ) : (
          <nav
            aria-label={copy.navAria}
            className="hidden lg:flex items-center gap-5 text-[13px] font-bold"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {navLinks.map((link) => {
              const isActive = link.matches.includes(activeSection);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap px-0.5 transition-colors duration-150 hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  style={{
                    color: isActive
                      ? 'var(--accent-primary)'
                      : 'var(--ink-secondary)',
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0.5 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        )}

        {/* Language + Theme + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={copy.languageAria}
            className="hidden lg:inline-flex items-center gap-0.5 rounded-full border p-0.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {LANGUAGE_OPTIONS.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  className={`inline-flex min-h-[32px] cursor-pointer items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    item.code === 'en' ? 'font-ltr' : 'font-rtl'
                  }`}
                  style={{
                    backgroundColor: active
                      ? 'var(--accent-primary)'
                      : 'transparent',
                    color: active
                      ? 'var(--accent-primary-ink)'
                      : 'var(--ink-secondary)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCycleLanguage}
            aria-label={copy.languageAria}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border px-3 text-xs font-bold transition-colors hover:border-[var(--accent-primary)] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            {currentLangShort}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.themeLight : copy.themeDark}
            className="studio-btn inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-150 hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="h-4 w-4 text-[var(--ink-primary)]"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
            className="studio-btn inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150 hover:border-[var(--accent-primary)] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Moving Sage Hairline + Scroll Progress Indicator */}
      <div className="relative h-[2px] w-full overflow-hidden">
        <div className="sage-hairline-track absolute inset-0">
          <div className="sage-hairline-beam" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 origin-left transition-transform duration-150 ease-out rtl:origin-right"
          style={{
            backgroundColor: 'var(--accent-primary)',
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-5 py-5 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <nav aria-label={copy.navAria} className="flex flex-col space-y-1">
            {viewMode === 'samples' ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome?.('#graphic-portfolio');
                }}
                className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl px-4 text-sm font-bold transition-colors hover:bg-[var(--accent-sage-wash)]"
                style={{ color: 'var(--ink-primary)' }}
              >
                <BackArrow className="h-4 w-4" aria-hidden="true" />
                <span>{labels.backToStudio}</span>
              </button>
            ) : (
              navLinks.map((link) => {
                const isActive = link.matches.includes(activeSection);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-bold transition-colors hover:bg-[var(--accent-sage-wash)]"
                    style={{
                      color: isActive
                        ? 'var(--accent-primary)'
                        : 'var(--ink-primary)',
                      backgroundColor: isActive
                        ? 'var(--accent-sage-wash)'
                        : 'transparent',
                    }}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })
            )}
          </nav>

          <div
            className="mt-4 flex items-center justify-start border-t pt-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div
              role="group"
              aria-label={copy.languageAria}
              className="inline-flex items-center gap-1 rounded-full border p-1"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {LANGUAGE_OPTIONS.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(item.code);
                      setMobileOpen(false);
                    }}
                    className={`inline-flex min-h-[36px] cursor-pointer items-center whitespace-nowrap rounded-full px-4 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                      item.code === 'en' ? 'font-ltr' : 'font-rtl'
                    }`}
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-primary)'
                        : 'transparent',
                      color: active
                        ? 'var(--accent-primary-ink)'
                        : 'var(--ink-secondary)',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
