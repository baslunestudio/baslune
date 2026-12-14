import { SiteLanguage } from '../../data/siteContent';
import { SampleServiceCategory } from '../../data/samples/sampleMetadata';
import cosmeticsSampleImg from '../../assets/images/sample_social_cosmetics_1796746103272.jpg';
import realEstateShowcaseImg from '../../assets/images/real_estate_showcase_1796743900586.jpg';

interface BeforeAfterGalleryProps {
  category: SampleServiceCategory;
  language: SiteLanguage;
}

const LABELS: Record<SiteLanguage, { before: string; after: string }> = {
  ku: { before: 'پێش', after: 'دوای' },
  en: { before: 'Before', after: 'After' },
  ar: { before: 'قبل', after: 'بعد' },
};

function renderBeforeVisual(category: SampleServiceCategory) {
  switch (category) {
    case 'cv':
      return (
        <div
          dir="ltr"
          className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-neutral-300 bg-neutral-100 p-4 sm:h-48"
        >
          <div className="space-y-1.5 border-b border-neutral-300 pb-2.5">
            <div className="h-2.5 w-36 bg-neutral-500" />
            <div className="h-1.5 w-48 bg-neutral-400" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full bg-neutral-400" />
            <div className="h-1.5 w-11/12 bg-neutral-400" />
            <div className="h-1.5 w-full bg-neutral-300" />
            <div className="h-1.5 w-10/12 bg-neutral-400" />
            <div className="h-1.5 w-full bg-neutral-300" />
            <div className="h-1.5 w-9/12 bg-neutral-400" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-4/5 bg-neutral-300" />
            <div className="h-1.5 w-3/4 bg-neutral-300" />
          </div>
        </div>
      );

    case 'social':
      return (
        <div className="relative h-44 overflow-hidden rounded-xl border border-neutral-400 sm:h-48">
          <img
            src={cosmeticsSampleImg}
            alt="Before"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-70 saturate-50"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/25 p-3">
            <span className="bg-red-600 px-3 py-1 text-xs font-extrabold tracking-wide text-white shadow">
              OFFER -50%
            </span>
            <span className="border-2 border-yellow-300 bg-white px-3 py-1 text-[11px] font-bold text-black">
              BUY NOW · BEST PRICE
            </span>
          </div>
        </div>
      );

    case 'ui':
      return (
        <div
          dir="ltr"
          className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-neutral-300 bg-neutral-200 p-3.5 sm:h-48"
        >
          <div className="flex items-center gap-1.5 border-b border-neutral-300 pb-2">
            <span className="h-3 w-10 bg-neutral-400" />
            <span className="h-3 w-10 bg-neutral-400" />
            <span className="h-3 w-10 bg-neutral-400" />
            <span className="h-3 w-10 bg-neutral-400" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-2">
              <div className="h-3 w-4/5 bg-neutral-500" />
              <div className="h-2 w-full bg-neutral-400" />
              <div className="flex gap-1.5 pt-1">
                <span className="h-5 w-14 bg-blue-600" />
                <span className="h-5 w-14 bg-red-600" />
              </div>
            </div>
            <div className="h-20 bg-neutral-400" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-6 bg-neutral-300" />
            <div className="h-6 bg-neutral-300" />
            <div className="h-6 bg-neutral-300" />
          </div>
        </div>
      );

    case 'content':
      return (
        <div
          dir="ltr"
          className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-neutral-300 bg-neutral-100 p-4 sm:h-48"
        >
          <div className="space-y-2">
            <div className="h-2.5 w-3/4 bg-neutral-500" />
            <div className="h-2 w-full bg-neutral-400" />
            <div className="h-2 w-5/6 bg-neutral-400" />
            <div className="h-2 w-2/3 bg-neutral-300" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="bg-neutral-300 px-2 py-0.5 text-[9px] text-neutral-600">#post</span>
            <span className="bg-neutral-300 px-2 py-0.5 text-[9px] text-neutral-600">#sale</span>
            <span className="bg-neutral-300 px-2 py-0.5 text-[9px] text-neutral-600">#new</span>
            <span className="bg-neutral-300 px-2 py-0.5 text-[9px] text-neutral-600">#offer</span>
            <span className="bg-neutral-300 px-2 py-0.5 text-[9px] text-neutral-600">#shop</span>
          </div>
        </div>
      );
  }
}

function renderAfterVisual(category: SampleServiceCategory) {
  switch (category) {
    case 'cv':
      return (
        <div
          dir="ltr"
          className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-[#4B6B55]/30 bg-[#FAF7F1] p-4 shadow-sm sm:h-48"
        >
          <div className="flex items-center justify-between border-b border-[#4B6B55]/25 pb-2.5">
            <div className="space-y-1.5">
              <div className="h-3 w-28 rounded-sm bg-[#181D1A]" />
              <div className="h-1.5 w-20 rounded-sm bg-[#4B6B55]" />
            </div>
            <div className="h-5 w-12 rounded-full bg-[#E3EBE4]" />
          </div>
          <div className="grid grid-cols-12 gap-3.5">
            <div className="col-span-4 space-y-2 border-r border-[#4B6B55]/15 pr-2">
              <div className="h-1.5 w-12 rounded-sm bg-[#4B6B55]" />
              <div className="h-1.5 w-full rounded-sm bg-[#C8D8CC]" />
              <div className="h-1.5 w-4/5 rounded-sm bg-[#C8D8CC]" />
              <div className="h-1.5 w-5/6 rounded-sm bg-[#C8D8CC]" />
            </div>
            <div className="col-span-8 space-y-2">
              <div className="h-1.5 w-16 rounded-sm bg-[#4B6B55]" />
              <div className="h-1.5 w-full rounded-sm bg-[#181D1A]/75" />
              <div className="h-1.5 w-11/12 rounded-sm bg-[#434E47]/45" />
              <div className="h-1.5 w-4/5 rounded-sm bg-[#434E47]/45" />
              <div className="pt-1 h-1.5 w-14 rounded-sm bg-[#4B6B55]" />
              <div className="h-1.5 w-10/12 rounded-sm bg-[#434E47]/45" />
            </div>
          </div>
        </div>
      );

    case 'social':
      return (
        <div className="relative h-44 overflow-hidden rounded-xl border border-[#4B6B55]/35 shadow-sm sm:h-48">
          <img
            src={cosmeticsSampleImg}
            alt="After"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#181D1A]/80 via-[#181D1A]/35 to-transparent"
          />
          <div className="pointer-events-none absolute inset-3 flex flex-col justify-between border border-[#FAF7F1]/35 p-3">
            <div className="flex items-center justify-between">
              <span
                dir="ltr"
                className="font-mono-tech text-[9.5px] font-semibold tracking-[0.2em] text-[#FAF7F1]"
              >
                SERA BOTANICALS
              </span>
              <span className="h-px w-6 bg-[#C8D8CC]" />
            </div>
            <p
              dir="ltr"
              className="text-xs font-semibold tracking-wide text-[#FAF7F1]"
            >
              Pure Botanical Care
            </p>
          </div>
        </div>
      );

    case 'ui':
      return (
        <div
          dir="ltr"
          className="flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-[#4B6B55]/35 bg-[#151E19] p-3.5 text-[#F7F5EE] shadow-sm sm:h-48"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8EB398]" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            </div>
            <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#C8D8CC]">
              BASLUNE UI
            </span>
          </div>
          <div className="grid grid-cols-12 items-center gap-3">
            <div className="col-span-6 space-y-2">
              <div className="h-1.5 w-12 rounded-full bg-[#8EB398]" />
              <div className="h-2.5 w-full rounded-sm bg-[#F7F5EE]" />
              <div className="h-2.5 w-4/5 rounded-sm bg-[#F7F5EE]/85" />
              <div className="mt-2 h-5 w-20 rounded-full bg-[#8EB398]" />
            </div>
            <div className="col-span-6 overflow-hidden rounded-lg border border-white/15">
              <img
                src={realEstateShowcaseImg}
                alt="After UI"
                loading="lazy"
                decoding="async"
                className="h-24 w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    case 'content':
      return (
        <div
          dir="ltr"
          className="grid h-44 grid-cols-3 gap-2.5 overflow-hidden rounded-xl border border-[#4B6B55]/30 bg-[#FAF7F1] p-3.5 shadow-sm sm:h-48"
        >
          <div className="flex flex-col justify-between rounded-lg bg-[#181D1A] p-2.5 text-[#F7F5EE]">
            <span className="h-1.5 w-6 rounded-full bg-[#8EB398]" />
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded-sm bg-[#F7F5EE]" />
              <div className="h-2 w-3/4 rounded-sm bg-[#F7F5EE]/70" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg bg-[#E3EBE4] p-2.5">
            <span className="h-1.5 w-6 rounded-full bg-[#4B6B55]" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-sm bg-[#181D1A]" />
              <div className="h-1.5 w-4/5 rounded-sm bg-[#434E47]/65" />
              <div className="h-1.5 w-3/4 rounded-sm bg-[#434E47]/65" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-[#4B6B55]/25 bg-[#F2EEE4] p-2.5">
            <span className="h-1.5 w-6 rounded-full bg-[#4B6B55]" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-sm bg-[#181D1A]" />
              <div className="h-6 w-full rounded bg-[#4B6B55]" />
            </div>
          </div>
        </div>
      );
  }
}

export function BeforeAfterGallery({
  category,
  language,
}: BeforeAfterGalleryProps) {
  const labels = LABELS[language];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
      <div>
        <p
          className="mb-2 text-xs font-bold tracking-wide"
          style={{ color: 'var(--ink-muted)' }}
        >
          {labels.before}
        </p>
        {renderBeforeVisual(category)}
      </div>

      <div>
        <p
          className="mb-2 text-xs font-bold tracking-wide"
          style={{ color: 'var(--accent-primary)' }}
        >
          {labels.after}
        </p>
        {renderAfterVisual(category)}
      </div>
    </div>
  );
}
