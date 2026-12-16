import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import { SiteLanguage } from '../data/siteContent';
import {
  MergedPortfolioProject,
  MergedWorkLocalized,
} from '../data/mergedWorkData';
import { CASE_STUDY_ENRICHMENTS } from '../data/portfolioProfileData';
import { withBase } from '../utils/assetPath';

interface ProjectLightboxModalProps {
  project: MergedPortfolioProject | null;
  initialSlideIndex?: number;
  modalCopy: MergedWorkLocalized['modal'];
  language: SiteLanguage;
  onClose: () => void;
  onRequestSimilar: (project: MergedPortfolioProject) => void;
}

export function ProjectLightboxModal({
  project,
  initialSlideIndex = 0,
  modalCopy,
  language,
  onClose,
  onRequestSimilar,
}: ProjectLightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialSlideIndex);
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});
  const isEnglish = language === 'en';
  const isRtl = !isEnglish;

  useEffect(() => {
    setActiveIndex(initialSlideIndex);
    setImageErrorMap({});
  }, [project?.id, initialSlideIndex]);

  useEffect(() => {
    if (!project) return;
    const total = project.gallery.length;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (total > 1 && e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          isRtl ? (prev + 1) % total : (prev - 1 + total) % total
        );
      } else if (total > 1 && e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          isRtl ? (prev - 1 + total) % total : (prev + 1) % total
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, isRtl, onClose]);

  if (!project) return null;

  const slides = project.gallery;
  const activeSlide = slides[activeIndex] ?? slides[0];
  const hasMultiple = slides.length > 1;
  const hasError = Boolean(imageErrorMap[activeSlide.id]);
  const caseStudy = CASE_STUDY_ENRICHMENTS[language][project.id];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const classificationColors = {
    completed: 'var(--accent-primary)',
    concept: 'var(--ink-secondary)',
    'ai-assisted': 'var(--pastel-lavender-ink)',
    experimental: 'var(--accent-coral)',
  } as const;
  const activeClsColor =
    classificationColors[caseStudy?.classification ?? 'concept'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111513]/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-accent)',
          color: 'var(--ink-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b px-4 py-3.5 backdrop-blur-md sm:px-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums tracking-[0.16em] [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-primary)' }}
              >
                {project.index}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--border-accent)' }}>
                ·
              </span>
              <span className="truncate" style={{ color: 'var(--ink-secondary)' }}>
                {project.category}
              </span>
              {caseStudy && (
                <>
                  <span aria-hidden="true" style={{ color: 'var(--border-accent)' }}>
                    ·
                  </span>
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: activeClsColor }}
                  >
                    {caseStudy.classificationLabel}
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-lightbox-title"
              className="mt-1 truncate text-base font-extrabold sm:text-lg"
              style={{ color: 'var(--ink-primary)' }}
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeLabel}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-10 sm:w-10"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Case Study Modal Content */}
        <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8">
          {/* Gallery / Visual Stage */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div
              className="overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <div
                className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                {!hasError ? (
                  <img
                    src={withBase(activeSlide.src)}
                    alt={activeSlide.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrorMap((prev) => ({
                        ...prev,
                        [activeSlide.id]: true,
                      }))
                    }
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <span
                      dir="ltr"
                      className="font-ltr text-lg font-medium tracking-[0.2em]"
                      style={{ color: 'var(--accent-champagne-ink)' }}
                    >
                      {project.title}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {activeSlide.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Active Slide Metadata & Prev/Next Controls */}
              <div
                className="flex items-center justify-between gap-3 border-t px-4 py-3"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="min-w-0">
                  <p
                    className="truncate text-xs font-semibold sm:text-[13px]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {activeSlide.title}
                  </p>
                  {activeSlide.caption && (
                    <p
                      className="mt-0.5 line-clamp-2 text-xs"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {activeSlide.caption}
                    </p>
                  )}
                </div>

                {hasMultiple && (
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      dir="ltr"
                      className="font-mono-tech tabular-nums text-xs [unicode-bidi:isolate]"
                      style={{ color: 'var(--pastel-lavender-ink)' }}
                    >
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(slides.length).padStart(2, '0')}
                    </span>

                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={modalCopy.previousLabel}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {isRtl ? (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={modalCopy.nextLabel}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {isRtl ? (
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {hasMultiple && (
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--ink-secondary)' }}>
                    {project.galleryLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono-tech tabular-nums [unicode-bidi:isolate]"
                    style={{ color: 'var(--pastel-lavender-ink)' }}
                  >
                    {String(slides.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${slide.number} — ${slide.title}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                        style={{
                          borderColor: isCurrent
                            ? 'var(--accent-champagne)'
                            : 'var(--border-hairline)',
                          opacity: isCurrent ? 1 : 0.65,
                        }}
                      >
                        <img
                          src={withBase(slide.src)}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Case Study Info Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              {caseStudy ? (
                <>
                  {/* 1. Project Objective */}
                  <div>
                    <h4
                      className="text-xs font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {caseStudy.objectiveHeading}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13px] ${
                        isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {caseStudy.objective}
                    </p>
                  </div>

                  {/* 2. Creative Direction & Decisions */}
                  <div
                    className="border-t pt-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <h4
                      className="text-xs font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {caseStudy.creativeDirectionHeading}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13px] ${
                        isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {caseStudy.creativeDirection}
                    </p>
                  </div>

                  {/* 3. Tools & AI-Assisted Workflow */}
                  <div
                    className="border-t pt-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <h4
                      className="text-xs font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {caseStudy.workflowHeading}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13px] ${
                        isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {caseStudy.workflow}
                    </p>
                  </div>

                  {/* 4. Implementation & Refinements */}
                  <div
                    className="border-t pt-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <h4
                      className="text-xs font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {caseStudy.implementationHeading}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13px] ${
                        isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {caseStudy.implementation}
                    </p>
                  </div>

                  {/* 5. Final Result */}
                  <div
                    className="border-t pt-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <h4
                      className="text-xs font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {caseStudy.finalResultHeading}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs sm:text-[13px] ${
                        isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {caseStudy.finalResult}
                    </p>
                  </div>
                </>
              ) : (
                <div>
                  <h4
                    className="text-xs font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {modalCopy.overviewHeading}
                  </h4>
                  <p
                    className={`mt-1.5 text-sm ${
                      isEnglish ? 'leading-[1.7]' : 'leading-[1.88]'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {project.description}
                  </p>
                </div>
              )}

              {/* Challenge & Solution (e.g. ClinicU) */}
              {project.challengeBody && (
                <div
                  className="border-t pt-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h4
                    className="text-xs font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {project.challengeHeading}
                  </h4>
                  <p
                    className={`mt-1.5 text-xs sm:text-[13px] ${
                      isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {project.challengeBody}
                  </p>
                </div>
              )}

              {project.solutionBody && (
                <div
                  className="border-t pt-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h4
                    className="text-xs font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {project.solutionHeading}
                  </h4>
                  <p
                    className={`mt-1.5 text-xs sm:text-[13px] ${
                      isEnglish ? 'leading-[1.68]' : 'leading-[1.85]'
                    }`}
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {project.solutionBody}
                  </p>
                </div>
              )}

              {/* Technologies & Tools (clean unboxed typographic metadata) */}
              {caseStudy && caseStudy.technologiesAndTools.length > 0 && (
                <div
                  className="border-t pt-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h4
                    className="text-xs font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {caseStudy.toolsHeading}
                  </h4>
                  <p
                    dir="ltr"
                    className="font-mono-tech mt-1.5 text-xs leading-relaxed [unicode-bidi:isolate]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {caseStudy.technologiesAndTools.join(' · ')}
                  </p>
                </div>
              )}

              {/* Deliverables */}
              {project.deliverables && project.deliverables.length > 0 && (
                <div
                  className="border-t pt-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h4
                    className="text-xs font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {project.deliverablesHeading}
                  </h4>
                  <ul
                    className="mt-2 space-y-1.5 text-xs sm:text-[13px]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--pastel-mint-ink)' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.disclaimer && (
                <p
                  className={`border-t pt-3.5 text-xs ${
                    isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'
                  }`}
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {project.disclaimer}
                </p>
              )}
            </div>

            {/* Footer Modal Actions */}
            <div
              className="flex flex-col gap-2.5 border-t pt-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary-ink)',
                  }}
                >
                  <span>{project.liveCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-5 py-2.5 text-xs font-bold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                style={{
                  borderColor: 'var(--border-champagne)',
                  backgroundColor: 'var(--pastel-lavender-wash)',
                  color: 'var(--pastel-lavender-ink)',
                }}
              >
                <span>{modalCopy.startSimilarCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
