import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SocialIndustryId, SocialSampleItem } from '../../data/samples/types';
import cosmeticsSampleImg from '../../assets/images/sample_social_cosmetics_1796746103272.jpg';
import restaurantSampleImg from '../../assets/images/sample_social_restaurant_1796746102233.jpg';
import technologySampleImg from '../../assets/images/sample_social_technology_1796746104325.jpg';
import fashionSampleImg from '../../assets/images/sample_social_fashion_1796746104161.jpg';
import realEstateSampleImg from '../../assets/images/real_estate_showcase_1796743900586.jpg';
import healthcareSampleImg from '../../assets/images/sample_social_healthcare_1796747146283.jpg';
import educationSampleImg from '../../assets/images/sample_social_education_1796747148135.jpg';
import fitnessSampleImg from '../../assets/images/sample_social_fitness_1796747148144.jpg';
import luxurySampleImg from '../../assets/images/sample_social_luxury_1796747148278.jpg';
import businessSampleImg from '../../assets/images/sample_social_business_1796747148718.jpg';

export const SOCIAL_IMAGE_MAP: Record<SocialIndustryId, string> = {
  cosmetics: cosmeticsSampleImg,
  restaurant: restaurantSampleImg,
  technology: technologySampleImg,
  fashion: fashionSampleImg,
  realestate: realEstateSampleImg,
  healthcare: healthcareSampleImg,
  education: educationSampleImg,
  fitness: fitnessSampleImg,
  luxury: luxurySampleImg,
  business: businessSampleImg,
};

export function SafeSocialPhoto({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{ backgroundColor: 'var(--bg-surface)' }}
        aria-label={alt}
      >
        <span
          className="font-mono-tech text-[11px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          BASLUNE CONCEPT
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function renderGraphicOverlay(post: SocialSampleItem) {
  switch (post.id) {
    /* 01. COSMETICS: Ivory double hairline border */
    case 'cosmetics':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FAF6EF]/88 via-[#FAF6EF]/40 to-transparent sm:h-24" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF6EF]/95 via-[#FAF6EF]/72 to-transparent sm:h-34" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between border border-[#111315]/15 p-2.5 sm:inset-3 sm:p-4">
            <div className="flex items-center justify-between gap-2 text-[#111315]">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.2em] sm:text-[10px] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span className="h-px w-6 bg-[#8F7347] sm:w-8" aria-hidden="true" />
            </div>
            <div className="text-[#111315]">
              <h4 className="text-sm font-semibold leading-snug sm:text-lg">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#3E434A] sm:mt-1 sm:text-xs">{post.subline}</p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 border-b border-[#8F7347] pb-0.5 text-[10px] font-semibold text-[#6F5732] sm:mt-2 sm:text-[11px]">
                <span>{post.cta}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </div>
            </div>
          </div>
        </>
      );

    /* 02. RESTAURANT: Candlelit dark vignette & centered gold crest */
    case 'restaurant':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-22 bg-gradient-to-b from-[#0E0F11]/90 via-[#0E0F11]/50 to-transparent sm:h-28" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0F11]/95 via-[#0E0F11]/72 to-transparent sm:h-34" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between border border-[#C2A678]/35 p-2.5 sm:inset-3 sm:p-4">
            <div className="flex flex-col items-center text-center">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.24em] text-[#C2A678] sm:text-[10.5px] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span aria-hidden="true" className="mt-1 h-px w-10 bg-[#C2A678]/60 sm:w-12" />
            </div>
            <div className="text-[#FAF7F1]">
              <h4 className="text-sm font-semibold leading-snug sm:text-lg">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#D8D3CA] sm:mt-1 sm:text-xs">{post.subline}</p>
              <div className="mt-2 inline-flex border border-[#C2A678]/60 bg-[#111315]/75 px-2.5 py-1 text-[10px] font-medium text-[#EFE6D5] sm:px-3 sm:text-[10.5px]">
                {post.cta}
              </div>
            </div>
          </div>
        </>
      );

    /* 03. TECHNOLOGY: Precision telemetry bar + spec indices */
    case 'technology':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F1215]/90 via-[#0F1215]/45 to-transparent sm:h-24" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1215]/95 via-[#0F1215]/72 to-transparent sm:h-34" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-2 text-[#EFE6D5]">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.2em] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="font-mono-tech text-[9.5px] text-[#C2A678] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="text-[#F5F2EC]">
              <h4 className="text-sm font-semibold leading-snug sm:text-lg">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#C2C7CE] sm:mt-1 sm:text-xs">{post.subline}</p>
              <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-1.5 text-[10px] sm:pt-2 sm:text-[10.5px]">
                <span className="font-medium text-[#C2A678]">{post.cta}</span>
                <span dir="ltr" className="font-mono-tech text-[9px] text-[#9BA3AE] [unicode-bidi:isolate]">1080 × 1080</span>
              </div>
            </div>
          </div>
        </>
      );

    /* 04. FASHION: Champagne editorial lookbook floating base strip */
    case 'fashion':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F4EFE6]/88 via-[#F4EFE6]/35 to-transparent sm:h-24" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4EFE6]/95 via-[#F4EFE6]/70 to-transparent sm:h-32" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between p-2 sm:inset-3 sm:p-4">
            <div className="flex items-start justify-between text-[#14171A]">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.22em] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="font-mono-tech text-[9px] tracking-[0.14em] text-[#5B544A] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="border-s-2 border-[#8F7347] bg-[#FAF7F1]/88 px-2.5 py-1.5 text-[#14171A] backdrop-blur-[2px] sm:px-3 sm:py-2">
              <h4 className="text-xs font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#43474D] sm:text-[11px]">{post.subline}</p>
              <p className="mt-1 text-[10px] font-semibold text-[#8F7347] sm:text-[10.5px]">{post.cta}</p>
            </div>
          </div>
        </>
      );

    /* 05. REAL ESTATE: Architectural obsidian bottom ledger */
    case 'realestate':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/70 to-transparent" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            <div className="flex items-center justify-between px-3.5 pt-3 text-[#FAF7F1] sm:px-4 sm:pt-4">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.2em] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="border border-[#C2A678]/60 bg-[#111315]/70 px-2 py-0.5 font-mono-tech text-[9px] text-[#C2A678] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="border-t border-[#C2A678]/45 bg-[#121418]/90 px-3.5 py-2.5 text-[#FAF7F1] sm:px-4 sm:py-3">
              <h4 className="text-xs font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <div className="mt-1 flex items-center justify-between gap-2 text-[10px] text-[#C8C3B9]">
                <span className="truncate">{post.subline}</span>
                <span className="shrink-0 font-semibold text-[#C2A678]">{post.cta}</span>
              </div>
            </div>
          </div>
        </>
      );

    /* 06. HEALTHCARE: Calm pearl split frame with clean top clinic badge */
    case 'healthcare':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F7FAFC]/96 via-[#F7FAFC]/82 to-transparent sm:h-36" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between p-1.5 sm:inset-3 sm:p-2">
            <div className="flex items-center justify-between">
              <span dir="ltr" className="rounded bg-white/90 px-2.5 py-1 font-mono-tech text-[9.5px] font-semibold tracking-[0.16em] text-[#1C323B] shadow-sm [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="rounded bg-[#1C323B]/85 px-2 py-0.5 font-mono-tech text-[9px] text-white [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="rounded border border-[#1C323B]/15 bg-white/90 p-2.5 text-[#122026] backdrop-blur-[2px] sm:p-3">
              <h4 className="text-xs font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] text-[#455A64] sm:text-[11px]">{post.subline}</p>
              <p className="mt-1 text-[10px] font-semibold text-[#1C5D68]">{post.cta} →</p>
            </div>
          </div>
        </>
      );

    /* 07. EDUCATION: Structured cohort admission header + dark studio base */
    case 'education':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#171A21]/88 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171A21]/95 via-[#171A21]/78 to-transparent sm:h-34" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-[#FAF7F1]">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.18em] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="rounded bg-[#C2A678] px-2 py-0.5 font-mono-tech text-[9px] font-bold text-[#14161A] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="border-s-2 border-[#C2A678] ps-2.5 text-[#FAF7F1]">
              <h4 className="text-sm font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] text-[#CBD0D8] sm:text-[11px]">{post.subline}</p>
              <span className="mt-1.5 inline-block border-b border-[#C2A678] pb-0.5 text-[10px] font-semibold text-[#EFE6D5]">
                {post.cta}
              </span>
            </div>
          </div>
        </>
      );

    /* 08. FITNESS: Bold obsidian geometric performance framing */
    case 'fitness':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/95 via-black/25 to-black/65" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between border border-white/20 p-2.5 sm:inset-3 sm:p-4">
            <div className="flex items-center justify-between">
              <span dir="ltr" className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-white [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-bold text-[#C2A678] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="text-white">
              <h4 className="text-sm font-bold uppercase tracking-tight leading-snug sm:text-lg">
                {post.headline}
              </h4>
              <p className="mt-0.5 text-[10px] text-[#D1D5DB] sm:text-xs">{post.subline}</p>
              <div className="mt-2 inline-flex bg-[#C2A678] px-2.5 py-1 text-[10px] font-bold text-[#111315]">
                {post.cta}
              </div>
            </div>
          </div>
        </>
      );

    /* 09. LUXURY: Museum placard champagne frame preserving center timepiece */
    case 'luxury':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/80 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />
          <div className="pointer-events-none absolute inset-2.5 flex flex-col justify-between border border-[#C2A678]/50 p-2.5 sm:inset-3 sm:p-4">
            <div className="flex items-center justify-center gap-2 text-center">
              <span className="h-px w-5 bg-[#C2A678]/60" aria-hidden="true" />
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.24em] text-[#EFE6D5] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span className="h-px w-5 bg-[#C2A678]/60" aria-hidden="true" />
            </div>
            <div className="text-center text-[#FAF7F1]">
              <p dir="ltr" className="font-mono-tech text-[9px] tracking-[0.18em] text-[#C2A678] [unicode-bidi:isolate]">
                {post.tagText}
              </p>
              <h4 className="mt-0.5 text-sm font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] text-[#D4CEC2] sm:text-[11px]">{post.subline}</p>
              <span className="mt-1.5 inline-block text-[10px] font-medium tracking-wide text-[#C2A678]">
                {post.cta}
              </span>
            </div>
          </div>
        </>
      );

    /* 10. BUSINESS: Dark frosted corporate promo band */
    case 'business':
      return (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0E1116]/85 to-transparent" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3 sm:p-4">
            <div className="flex items-center justify-between text-[#FAF7F1]">
              <span dir="ltr" className="font-mono-tech text-[9.5px] font-semibold tracking-[0.18em] [unicode-bidi:isolate]">
                {post.brandName}
              </span>
              <span dir="ltr" className="font-mono-tech text-[9.5px] text-[#C2A678] [unicode-bidi:isolate]">
                {post.tagText}
              </span>
            </div>
            <div className="rounded border border-white/15 bg-[#12161D]/88 p-2.5 text-[#FAF7F1] backdrop-blur-sm sm:p-3.5">
              <h4 className="text-xs font-semibold leading-snug sm:text-base">{post.headline}</h4>
              <p className="mt-0.5 text-[10px] text-[#CBD0D8] sm:text-[11px]">{post.subline}</p>
              <div className="mt-1.5 flex items-center justify-between border-t border-white/10 pt-1.5 text-[10px]">
                <span className="font-semibold text-[#C2A678]">{post.cta}</span>
                <ArrowUpRight className="h-3 w-3 text-[#C2A678]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </>
      );
  }
}

interface SocialSamplesGalleryProps {
  items: SocialSampleItem[];
  conceptBadge: string;
  isEnglish: boolean;
  inspectLabel?: string;
  onInspect?: (item: SocialSampleItem) => void;
}

export function SocialSamplesGallery({
  items,
  conceptBadge,
  isEnglish,
  inspectLabel,
  onInspect,
}: SocialSamplesGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
      {items.map((post) => {
        const imageSrc = SOCIAL_IMAGE_MAP[post.id];

        return (
          <article
            key={post.id}
            className="studio-card flex flex-col overflow-hidden rounded-2xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            {/* Meta Header */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  dir="ltr"
                  className="font-mono-tech tabular-nums text-[11px] font-semibold [unicode-bidi:isolate]"
                  style={{ color: 'var(--accent-champagne-ink)' }}
                >
                  #{post.index}
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {post.industry}
                </span>
              </div>
              <span
                dir="ltr"
                className="font-mono-tech text-[10.5px] [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-champagne-ink)' }}
              >
                {post.format}
              </span>
            </div>

            {/* 1:1 Art-Directed Graphic Social Post */}
            <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
              <SafeSocialPhoto src={imageSrc} alt={`${post.brandName} — ${post.industry}`} />
              {renderGraphicOverlay(post)}
            </div>

            {/* Caption Note + View Details Trigger */}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <p
                  className={`text-xs ${isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'}`}
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {post.captionNote}
                </p>
                <p
                  className="font-mono-tech text-[10px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {conceptBadge}
                </p>
              </div>

              {onInspect && inspectLabel && (
                <button
                  type="button"
                  onClick={() => onInspect(post)}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-[11px] font-semibold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                  style={{
                    borderColor: 'var(--border-champagne)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{inspectLabel}</span>
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
