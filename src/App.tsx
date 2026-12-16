import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  DEFAULT_THEME,
  LANGUAGE_STORAGE_KEY,
  SITE_CONTENT,
  SiteLanguage,
  SiteTheme,
  THEME_STORAGE_KEY,
} from './data/siteContent';
import { SampleCategoryId } from './components/ServiceSamplesPanel';
import { LogoIntro } from './components/LogoIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndServicesSection } from './components/AboutAndServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import { PortfolioCollectionSection } from './components/PortfolioCollectionSection';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { ContactSection } from './components/ContactSection';
import { AllSamplesPage, SamplesPageSectionTab } from './components/AllSamplesPage';
import { CollectionFilterTab } from './components/samples/Portfolio100Gallery';
import { Footer } from './components/Footer';

function getInitialLanguage(): SiteLanguage {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'ku' || saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return DEFAULT_LANGUAGE;
}

function getInitialTheme(): SiteTheme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return DEFAULT_THEME;
}

function getInitialViewMode(): 'home' | 'samples' {
  if (typeof window !== 'undefined' && window.location.hash === '#/samples') {
    return 'samples';
  }
  return 'home';
}

function setMetaContent(selector: string, value: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.setAttribute('content', value);
  }
}

export default function App() {
  const [language, setLanguage] = useState<SiteLanguage>(getInitialLanguage);
  const [theme, setTheme] = useState<SiteTheme>(getInitialTheme);
  const [viewMode, setViewMode] = useState<'home' | 'samples'>(getInitialViewMode);
  const [samplesViewTab, setSamplesViewTab] =
    useState<SamplesPageSectionTab>('portfolio100');
  const [samples100Filter, setSamples100Filter] =
    useState<CollectionFilterTab>('all');
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState('top');

  const [externalRequestPrefill, setExternalRequestPrefill] = useState<{
    note: string;
    version: number;
  } | null>(null);

  const requestNameInputRef = useRef<HTMLInputElement | null>(null);

  const localized = SITE_CONTENT[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language === 'ku' ? 'ckb' : language;
    root.dir = localized.dir;
    document.title = localized.meta.title;

    setMetaContent('meta[name="description"]', localized.meta.description);
    setMetaContent('meta[property="og:title"]', localized.meta.title);
    setMetaContent('meta[property="og:description"]', localized.meta.description);
    setMetaContent('meta[name="twitter:title"]', localized.meta.title);
    setMetaContent('meta[name="twitter:description"]', localized.meta.description);

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [language, localized.dir, localized.meta.title, localized.meta.description]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [theme]);

  // Sync URL hash (#/samples) with viewMode
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/samples') {
        setViewMode('samples');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setViewMode('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll-spy across all 9 portfolio homepage sections
  useEffect(() => {
    if (viewMode !== 'home') return;
    const sectionIds = [
      'top',
      'about-services',
      'skills',
      'work',
      'graphic-portfolio',
      'social-portfolio',
      'opportunities',
      'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenAllSamples = useCallback(
    (
      initialTab: SamplesPageSectionTab = 'portfolio100',
      initialFilter: CollectionFilterTab = 'all'
    ) => {
      setSamplesViewTab(initialTab);
      setSamples100Filter(initialFilter);
      if (window.location.hash !== '#/samples') {
        window.location.hash = '#/samples';
      }
      setViewMode('samples');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleNavigateHome = useCallback((targetHash?: string) => {
    if (window.location.hash === '#/samples') {
      window.history.replaceState(null, '', targetHash || '#top');
    }
    setViewMode('home');

    requestAnimationFrame(() => {
      const targetId = (targetHash || '#top').replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const scrollToInquiryForm = useCallback(() => {
    const scrollFn = () => {
      const target =
        document.getElementById('project-request') ??
        document.getElementById('contact');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        requestNameInputRef.current?.focus({ preventScroll: true });
      }, 360);
    };

    if (viewMode === 'samples') {
      if (window.location.hash === '#/samples') {
        window.history.replaceState(null, '', '#contact');
      }
      setViewMode('home');
      requestAnimationFrame(() => {
        window.setTimeout(scrollFn, 60);
      });
    } else {
      requestAnimationFrame(scrollFn);
    }
  }, [viewMode]);

  const handleRequestSimilarFromSample = (
    categoryId: SampleCategoryId,
    prefillNote?: string
  ) => {
    const fallbackNote =
      localized.pricing.categories.find((c) => c.id === categoryId)?.title ??
      '';
    setExternalRequestPrefill({
      note: prefillNote || fallbackNote,
      version: Date.now(),
    });
    scrollToInquiryForm();
  };

  const handleRequestInquiryNote = (subject: string) => {
    const note =
      language === 'ku'
        ? `داواکاریی پڕۆژە / زانیاریی زیاتر سەبارەت بە: ${subject}`
        : language === 'ar'
          ? `استفسار وطلب مشروع بخصوص: ${subject}`
          : `Project inquiry regarding: ${subject}`;

    setExternalRequestPrefill({
      note,
      version: Date.now(),
    });
    scrollToInquiryForm();
  };

  return (
    <div
      dir={localized.dir}
      className={`min-h-screen overflow-x-hidden antialiased ${
        localized.dir === 'rtl' ? 'font-rtl' : 'font-ltr'
      }`}
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      {showIntro && (
        <LogoIntro
          language={language}
          onComplete={() => setShowIntro(false)}
        />
      )}

      <CustomCursor />

      <Navbar
        copy={localized.nav}
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        viewMode={viewMode}
        onNavigateHome={handleNavigateHome}
      />

      <main>
        {viewMode === 'samples' ? (
          <AllSamplesPage
            pricingCopy={localized.pricing}
            language={language}
            initialViewTab={samplesViewTab}
            initial100Filter={samples100Filter}
            onBackHome={() => handleNavigateHome('#graphic-portfolio')}
            onRequestSimilar={handleRequestSimilarFromSample}
          />
        ) : (
          <>
            {/* 1. Hero — BASLUNE Studio Introduction */}
            <HeroSection language={language} />

            {/* 2. About BASLUNE & Technology Services */}
            <AboutAndServicesSection
              aboutCopy={localized.about}
              servicesCopy={localized.services}
              language={language}
            />

            {/* 3. Skills & Expertise */}
            <SkillsSection language={language} />

            {/* 5. Selected Projects — Case Studies */}
            <WorkSection
              copy={localized.work}
              language={language}
              onRequestSimilarProject={handleRequestInquiryNote}
            />

            {/* 6. Graphic Design Portfolio — 50 Designs */}
            <PortfolioCollectionSection
              collection="graphic"
              language={language}
              onOpenAllSamples={handleOpenAllSamples}
              onRequestSimilarDesign={(prefillNote) => {
                setExternalRequestPrefill({
                  note: prefillNote,
                  version: Date.now(),
                });
                scrollToInquiryForm();
              }}
            />

            {/* 7. Social Media Design Portfolio — 50 Designs */}
            <PortfolioCollectionSection
              collection="social"
              language={language}
              onOpenAllSamples={handleOpenAllSamples}
              onRequestSimilarDesign={(prefillNote) => {
                setExternalRequestPrefill({
                  note: prefillNote,
                  version: Date.now(),
                });
                scrollToInquiryForm();
              }}
            />

            {/* 8. Available for Opportunities */}
            <OpportunitiesSection
              language={language}
              onContactClick={scrollToInquiryForm}
            />

            {/* 9. Contact & Inquiry Form */}
            <ContactSection
              copy={localized.contact}
              servicesCopy={localized.services}
              pricingCopy={localized.pricing}
              language={language}
              nameInputRef={requestNameInputRef}
              prefillRequest={externalRequestPrefill}
            />
          </>
        )}
      </main>

      <Footer
        copy={localized.footer}
        viewMode={viewMode}
        onNavigateHome={handleNavigateHome}
      />
    </div>
  );
}
