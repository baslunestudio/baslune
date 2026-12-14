import { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { SiteContent, SiteLanguage } from '../data/siteContent';
import {
  MERGED_WORK_DATA,
  MergedPortfolioProject,
  WorkFilterKey,
} from '../data/mergedWorkData';
import {
  CASE_STUDY_ENRICHMENTS,
  getPrimaryAsMergedProject,
} from '../data/portfolioProfileData';
import realEstateCoverImage from '../assets/images/real_estate_showcase_1796743900586.jpg';
import { ProjectLightboxModal } from './ProjectLightboxModal';
import { withBase } from '../utils/assetPath';

interface WorkSectionProps {
  copy: SiteContent['work'];
  language: SiteLanguage;
  onRequestSimilarProject?: (projectTitle: string) => void;
}

type WorkProject = SiteContent['work']['projects'][number];

const ELORIA_COVER_IMAGE = withBase('/assets/aistudio/1796032925349_cafe2a72.jpg');

const WORK_SECTION_COPY: Record<
  SiteLanguage,
  {
    kicker: string;
    heading: string;
    subtitle: string;
    caseStudyCta: string;
  }
> = {
  ku: {
    kicker: 'پڕۆژە و کەیس ستەدییەکان',
    heading: 'پڕۆژە هەڵبژێردراوەکان',
    subtitle:
      'جیاکردنەوەی ڕوون لە نێوان پڕۆژە تەواوکراوەکان، پڕۆژە کۆنسێپتەکان و دیزاینە تاقیکارییەکان — کلیک لە هەر پڕۆژەیەک بکە بۆ خوێندنەوەی کەیس ستەدیی تەواو.',
    caseStudyCta: 'کەیس ستەدی',
  },
  en: {
    kicker: 'Selected Projects — Case Studies',
    heading: 'Selected Projects',
    subtitle:
      'Production web platforms clearly distinguished from studio concepts and experimental studies — select any project to read its full case study.',
    caseStudyCta: 'Case Study',
  },
  ar: {
    kicker: 'المشاريع المختارة — دراسات حالة',
    heading: 'المشاريع المختارة',
    subtitle:
      'تمييز واضح بين المشاريع المكتملة والمفاهيم والتصاميم التجريبية — اضغط على أي مشروع لاستعراض دراسة الحالة الكاملة.',
    caseStudyCta: 'دراسة الحالة',
  },
};

const CLASSIFICATION_STYLES = {
  completed: {
    bg: 'var(--sage-surface)',
    color: 'var(--sage-surface-ink)',
    border: 'var(--border-accent)',
    dot: 'var(--accent-primary)',
  },
  concept: {
    bg: 'var(--cream-surface)',
    color: 'var(--cream-surface-ink)',
    border: 'var(--border-strong)',
    dot: 'var(--ink-secondary)',
  },
  experimental: {
    bg: 'var(--accent-coral-wash)',
    color: 'var(--accent-coral)',
    border: 'rgba(181, 77, 62, 0.35)',
    dot: 'var(--accent-coral)',
  },
} as const;

function ProjectShowcaseVisual({
  id,
  title,
  caption,
}: {
  id: WorkProject['id'];
  title: string;
  caption: string;
}) {
  const [imageError, setImageError] = useState(false);
  const isEloria = id === 'eloria';
  const imageSrc = isEloria ? ELORIA_COVER_IMAGE : realEstateCoverImage;

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border transition-colors duration-200 group-hover:border-[var(--accent-primary)]"
      style={{
        backgroundColor: isEloria ? '#F7F5EE' : '#141916',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {!imageError ? (
        <img
          src={imageSrc}
          alt={`${title} — ${caption}`}
          width={1024}
          height={640}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            isEloria ? 'object-contain p-3' : 'object-cover'
          }`}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center p-6 text-center"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <span
            dir="ltr"
            className="font-ltr text-lg font-semibold tracking-[0.18em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
}

function MergedCardVisual({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border transition-colors duration-200 group-hover:border-[var(--accent-primary)]"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {!failed ? (
        <img
          src={withBase(src)}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-5 text-center">
          <span
            dir="ltr"
            className="font-ltr text-base font-semibold tracking-[0.14em]"
            style={{ color: 'var(--accent-primary)' }}
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
}

export function WorkSection({
  copy,
  language,
  onRequestSimilarProject,
}: WorkSectionProps) {
  const isEnglish = language === 'en';
  const merged = MERGED_WORK_DATA[language];
  const sectionCopy = WORK_SECTION_COPY[language];
  const enrichments = CASE_STUDY_ENRICHMENTS[language];

  const [activeFilter, setActiveFilter] = useState<WorkFilterKey>('all');
  const [selectedProject, setSelectedProject] =
    useState<MergedPortfolioProject | null>(null);
  const [initialSlideIndex, setInitialSlideIndex] = useState(0);

  const showPrimaryProjects =
    activeFilter === 'all' || activeFilter === 'website-design';

  const visibleMergedProjects = merged.projects.filter((item) =>
    activeFilter === 'all'
      ? true
      : item.filterCategories.includes(activeFilter)
  );

  const openProjectLightbox = (
    project: MergedPortfolioProject,
    slideIndex = 0
  ) => {
    setInitialSlideIndex(slideIndex);
    setSelectedProject(project);
  };

  const handleRequestSimilar = (project: MergedPortfolioProject) => {
    setSelectedProject(null);
    if (onRequestSimilarProject) {
      onRequestSimilarProject(project.title);
    } else {
      document
        .getElementById('contact')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="work"
      className="relative py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-work)' }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        {/* Heading + Filter Bar */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {sectionCopy.kicker}
            </span>
            <h2
              className={`mt-2 text-balance font-extrabold ${
                isEnglish
                  ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                  : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {sectionCopy.heading}
            </h2>
            <p
              className={`mt-2.5 text-sm sm:text-base ${
                isEnglish ? 'leading-[1.68]' : 'leading-[1.88]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {sectionCopy.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={sectionCopy.heading}
            className="flex flex-wrap items-center gap-1.5"
          >
            {merged.filters.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  aria-pressed={active}
                  className="inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px] sm:py-1"
                  style={{
                    borderColor: active
                      ? 'var(--accent-primary)'
                      : 'var(--border-hairline)',
                    backgroundColor: active
                      ? 'var(--accent-primary)'
                      : 'var(--bg-surface)',
                    color: active
                      ? 'var(--accent-primary-ink)'
                      : 'var(--ink-secondary)',
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Portfolio Grid — Every Card Opens Full Case Study Modal + Preserves Live Links */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showPrimaryProjects &&
            copy.projects.map((project) => {
              const projectHref =
                project.id === 'eloria'
                  ? 'https://eloria-pari-s.baslunestudio.workers.dev/'
                  : project.url;
              const enrichment = enrichments[project.id];
              const mergedVersion = getPrimaryAsMergedProject(
                project.id,
                language,
                realEstateCoverImage
              );

              return (
                <article
                  key={project.id}
                  className="studio-card group flex flex-col justify-between rounded-[24px] border p-4 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openProjectLightbox(mergedVersion, 0)}
                      aria-label={`${project.title} — ${sectionCopy.caseStudyCta}`}
                      className="block w-full cursor-pointer rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <ProjectShowcaseVisual
                        id={project.id}
                        title={project.title}
                        caption={project.visualCaption}
                      />
                    </button>

                    <div className="mt-4 px-1">
                      {(() => {
                        const clsKey = enrichment?.classification ?? 'concept';
                        const clsStyle = CLASSIFICATION_STYLES[clsKey];
                        return (
                          <span
                            className="inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-bold"
                            style={{
                              backgroundColor: clsStyle.bg,
                              color: clsStyle.color,
                              borderColor: clsStyle.border,
                            }}
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: clsStyle.dot }}
                            />
                            <span className="truncate">
                              {enrichment?.classificationLabel ?? project.statusLabel}
                            </span>
                          </span>
                        );
                      })()}

                      <h3
                        dir="ltr"
                        className="font-ltr mt-1 truncate text-base font-extrabold sm:text-lg [unicode-bidi:isolate]"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="truncate text-xs font-medium"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.category}
                      </p>

                      <p
                        className={`mt-2 line-clamp-2 text-[13px] sm:text-[13.5px] ${
                          isEnglish ? 'leading-[1.58]' : 'leading-[1.72]'
                        }`}
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-4 flex items-center justify-between gap-2 border-t px-1 pt-2"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => openProjectLightbox(mergedVersion, 0)}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1.5 text-xs font-bold transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{sectionCopy.caseStudyCta}</span>
                    </button>

                    <a
                      href={projectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}

          {visibleMergedProjects.map((item) => {
            const enrichment = enrichments[item.id];
            return (
              <article
                key={item.id}
                className="studio-card group flex flex-col justify-between rounded-[24px] border p-4 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openProjectLightbox(item, 0)}
                    aria-label={`${item.title} — ${sectionCopy.caseStudyCta}`}
                    className="block w-full cursor-pointer rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  >
                    <MergedCardVisual
                      src={item.coverImage}
                      alt={item.coverAlt}
                      title={item.title}
                    />
                  </button>

                  <div className="mt-4 px-1">
                    {(() => {
                      const clsKey = enrichment?.classification ?? 'concept';
                      const clsStyle = CLASSIFICATION_STYLES[clsKey];
                      return (
                        <span
                          className="inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-bold"
                          style={{
                            backgroundColor: clsStyle.bg,
                            color: clsStyle.color,
                            borderColor: clsStyle.border,
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: clsStyle.dot }}
                          />
                          <span className="truncate">
                            {enrichment?.classificationLabel ?? item.statusLabel}
                          </span>
                        </span>
                      );
                    })()}

                    <h3
                      dir="auto"
                      className="mt-1.5 truncate text-base font-extrabold sm:text-lg"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="truncate text-xs font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {item.category}
                    </p>

                    <p
                      className={`mt-2 line-clamp-2 text-[13px] sm:text-[13.5px] ${
                        isEnglish ? 'leading-[1.58]' : 'leading-[1.72]'
                      }`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                <div
                  className="mt-4 flex items-center justify-between gap-2 border-t px-1 pt-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <button
                    type="button"
                    onClick={() => openProjectLightbox(item, 0)}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1.5 text-xs font-bold transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{sectionCopy.caseStudyCta}</span>
                  </button>

                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:min-h-[36px]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span>{item.liveCtaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {!showPrimaryProjects && visibleMergedProjects.length === 0 && (
          <p
            className="mt-8 rounded-2xl border p-8 text-center text-sm"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            {merged.emptyState}
          </p>
        )}
      </div>

      <ProjectLightboxModal
        project={selectedProject}
        initialSlideIndex={initialSlideIndex}
        modalCopy={merged.modal}
        language={language}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />

      <div className="sage-hairline-track absolute inset-x-0 bottom-0">
        <div className="sage-hairline-beam" />
      </div>
    </section>
  );
}
