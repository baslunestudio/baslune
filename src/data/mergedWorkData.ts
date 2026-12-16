import { SiteLanguage } from './siteContent';
import { withBase } from '../utils/assetPath';

export type WorkFilterKey =
  | 'all'
  | 'website-design'
  | 'brand-identity'
  | 'graphic-design'
  | 'social-media';

export interface WorkGallerySlide {
  id: string;
  number: string;
  src: string;
  title: string;
  caption?: string;
}

export interface MergedPortfolioProject {
  id: string;
  index: string;
  filterCategories: Exclude<WorkFilterKey, 'all'>[];
  title: string;
  category: string;
  statusLabel: string;
  description: string;
  disclaimer?: string;
  liveUrl?: string;
  liveCtaLabel?: string;
  inspectCtaLabel: string;
  coverImage: string;
  coverAlt: string;
  highlights: string[];
  detailsHeading?: string;
  detailsBody?: string;
  challengeHeading?: string;
  challengeBody?: string;
  solutionHeading?: string;
  solutionBody?: string;
  deliverablesHeading?: string;
  deliverables?: string[];
  galleryLabel: string;
  gallery: WorkGallerySlide[];
}

export interface MergedWorkLocalized {
  filters: { key: WorkFilterKey; label: string }[];
  featuredHeading: string;
  featuredSubheading: string;
  conceptsHeading: string;
  conceptsSubheading: string;
  emptyState: string;
  modal: {
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
    startSimilarCta: string;
    overviewHeading: string;
  };
  projects: MergedPortfolioProject[];
}

const RAW_MERGED_WORK_DATA: Record<SiteLanguage, MergedWorkLocalized> = {
  ku: {
    filters: [
      { key: 'all', label: 'هەموو کارەکان' },
      { key: 'website-design', label: 'دیزاینی وێبسایت' },
      { key: 'brand-identity', label: 'ناسنامەی براند' },
      { key: 'graphic-design', label: 'دیزاینی گرافیک' },
      { key: 'social-media', label: 'دیزاینی سۆشیال میدیا' },
    ],
    featuredHeading: 'پلاتفۆرم و گالێری پڕۆژەکان',
    featuredSubheading:
      'پڕۆژە جێبەجێکراوەکان و کۆنسێپتە تەواوەکان لەگەڵ گالێری وردەکاری بۆ پشکنینی ئەزموونی بەکارهێنەر و ناسنامە.',
    conceptsHeading: 'کۆنسێپتەکانی دیزاین بەپێی بوار',
    conceptsSubheading:
      'ستایلی براندسازی، دیزاینی گرافیک، سۆشیال میدیا و ڕووکاری وێب کە بۆ بوارە جیاوازەکان ئامادە کراون.',
    emptyState: 'هیچ پڕۆژەیەک لەم پۆلەدا نەدۆزرایەوە.',
    modal: {
      closeLabel: 'داخستن',
      previousLabel: 'پێشوو',
      nextLabel: 'دواتر',
      startSimilarCta: 'داواکردنی پڕۆژەی هاوشێوە',
      overviewHeading: 'تێڕوانینی گشتی',
    },
    projects: [
      {
        id: 'baslune-commerce',
        index: '03',
        filterCategories: ['website-design'],
        title: 'BASLUNE Commerce',
        category: 'بازرگانی ئەلیکترۆنی · سێ زمانی (KU / AR / EN)',
        statusLabel: 'پڕۆژەی تەواوکراو · ١١ وێنە',
        description:
          'وێبسایتێکی بازرگانی ئەلیکترۆنی سێ زمانی لوکسە کە بۆ نیشاندانی ئەزموونێکی مۆدێرنی کڕینی ئۆنلاین بە کوردی سۆرانی، عەرەبی و ئینگلیزی دیزاین کراوە.',
        liveUrl: 'https://baslune-commerce.vercel.app/',
        liveCtaLabel: 'لینکی پڕۆژەکە',
        inspectCtaLabel: 'پشکنینی گالێری و وردەکاری',
        coverImage: '/assets/merged/commerce-live.jpg',
        coverAlt: 'BASLUNE Commerce — ڕووکاری فرۆشگای ئۆنلاین',
        highlights: [
          'دیزاینی لوکسی UI/UX',
          'کەتەلۆگ و فلتەرکردن',
          'سەبەتەی کڕینی مۆدێرن',
          'پشتگیری سێ زمانی RTL/LTR',
        ],
        detailsHeading: 'ئەزموونی کڕینی دیجیتاڵی',
        detailsBody:
          'بە هاوسەنگیی نێوان شیکپۆشی و خێرایی، BASLUNE Commerce پۆلەکانی جلوبەرگ، ئەلیکترۆنیات، کەلوپەلی ماڵەوە و جوانکاری لە فرۆشگایەکی ڕێکخراو و وەڵامدەرەوەدا کۆدەکاتەوە.',
        deliverablesHeading: 'تایبەتمەندییە سەرەکییەکان',
        deliverables: [
          'دیزاینی لوکسی UI/UX بۆ بازرگانی ئەلیکترۆنی',
          'کەتەلۆگی کاڵاکان و پۆلێنکردنی ورد',
          'گەڕانی خێرا و فلتەرکردنی کاڵاکان',
          'ئەزموونی سەبەتەی کڕینی مۆدێرن',
          'پشتگیری سێ زمانی بە RTL و LTR لەسەر مۆبایل',
        ],
        galleryLabel: 'گالێری بەرهەم و ڕووکاری فرۆشگا',
        gallery: [
          { id: 'com-00', number: '00', src: '/assets/merged/commerce-live.jpg', title: 'ڕووکاری سەرەکی فرۆشگای BASLUNE Commerce' },
          { id: 'com-01', number: '01', src: '/assets/merged/commerce-01.jpg', title: 'کۆلێکشنی فاشن و جانتای چەرم' },
          { id: 'com-02', number: '02', src: '/assets/merged/commerce-02.jpg', title: 'جلوبەرگی تایبەت و پۆشاکی ڕۆژانە' },
          { id: 'com-03', number: '03', src: '/assets/merged/commerce-03.jpg', title: 'پێڵاوی مینیماڵیست لە چەرم و سوێد' },
          { id: 'com-04', number: '04', src: '/assets/merged/commerce-04.jpg', title: 'کاتژمێری کلاسیکی براند' },
          { id: 'com-05', number: '05', src: '/assets/merged/commerce-05.jpg', title: 'ئامێرە تەکنەلۆژییەکان و دەنگ' },
          { id: 'com-06', number: '06', src: '/assets/merged/commerce-06.jpg', title: 'کۆمەڵەی چاودێری پێست و جوانکاری' },
          { id: 'com-07', number: '07', src: '/assets/merged/commerce-07.jpg', title: 'کەلوپەلی دیکۆری ناوماڵ و سیرامیک' },
          { id: 'com-08', number: '08', src: '/assets/merged/commerce-08.jpg', title: 'بۆن و کەرەستەی مێزی ماڵەوە' },
          { id: 'com-09', number: '09', src: '/assets/merged/commerce-09.jpg', title: 'ئیکسسوارات و دیاریی تایبەت' },
          { id: 'com-10', number: '10', src: '/assets/merged/commerce-10.jpg', title: 'پاکێجینگ و سندووقی دیاریی BASLUNE' },
        ],
      },
      {
        id: 'baslune-real-estate-platform',
        index: '04',
        filterCategories: ['website-design'],
        title: 'BASLUNE Real Estate Platform',
        category: 'خانووبەرەی لوکس · پلاتفۆرمی وێب · سێ زمانی (KU / AR / EN)',
        statusLabel: 'پڕۆژەی تەواوکراو · ١١ وێنە',
        description:
          'پلاتفۆرمێکی دیجیتاڵی مۆدێرن بۆ بواری خانووبەرە کە بە ناسنامەیەکی بینراوی لوکس، پێکهاتەیەکی تەلارسازیی ڕێک و گالێری پیشاندانی موڵکەکان دروست کراوە.',
        liveUrl: 'https://baslune-realest.vercel.app/',
        liveCtaLabel: 'لینکی پڕۆژەکە',
        inspectCtaLabel: 'گالێری تەلارسازی',
        coverImage: '/assets/merged/realestate-live.jpg',
        coverAlt: 'BASLUNE Real Estate Platform — پلاتفۆرمی خانووبەرە',
        highlights: [
          'پێشانگای تەلارسازی ١٠ وێنەیی',
          'پلاتفۆرمی وێبی سێ زمانی',
          'دیزاینی تایبەت بۆ موڵکەکان',
          'خێرا و ڕێسپۆنسیڤ لەسەر مۆبایل',
        ],
        galleryLabel: 'وێنە تەلارسازییەکانی پڕۆژە',
        gallery: [
          { id: 're-00', number: '00', src: '/assets/merged/realestate-live.jpg', title: 'پلاتفۆرمی BASLUNE Real Estate' },
          { id: 're-01', number: '01', src: '/assets/merged/realestate-01.jpg', title: 'هۆڵی تەلارسازیی BASLUNE Estates' },
          { id: 're-02', number: '02', src: '/assets/merged/realestate-02.jpg', title: 'تاوەرەکانی هەولێر لە ئێوارەدا' },
          { id: 're-03', number: '03', src: '/assets/merged/realestate-03.jpg', title: 'پێنتهاوسی لوکس بە دیمەنی شار' },
          { id: 're-04', number: '04', src: '/assets/merged/realestate-04.jpg', title: 'ڤێلای کۆنکریتی کەنار ئاو' },
          { id: 're-05', number: '05', src: '/assets/merged/realestate-05.jpg', title: 'ڤێلای بەرد و مەلەوانگە' },
          { id: 're-06', number: '06', src: '/assets/merged/realestate-06.jpg', title: 'ساڵۆنی مەڕمەڕی دوو-قات' },
          { id: 're-07', number: '07', src: '/assets/merged/realestate-07.jpg', title: 'چێشتخانەی تەختە و مەڕمەڕی ڕەش' },
          { id: 're-08', number: '08', src: '/assets/merged/realestate-08.jpg', title: 'ڕووکاری شوقەکانی تراڤێرتین' },
          { id: 're-09', number: '09', src: '/assets/merged/realestate-09.jpg', title: 'تاوەری برۆنز و شوشە' },
          { id: 're-10', number: '10', src: '/assets/merged/realestate-10.jpg', title: 'ژووری سەرەکی بە دیمەنی پانۆراما' },
        ],
      },
      {
        id: 'baslune-clinicu',
        index: '05',
        filterCategories: ['website-design'],
        title: 'BASLUNE ClinicU',
        category: 'تەندروستی · پلاتفۆرمی وێب · پێشوازی AI · سێ زمانی',
        statusLabel: 'کەیس ستەدی · ٣ وێنە',
        description:
          'پلاتفۆرمێکی دیجیتاڵی لوکس و سێ زمانی بۆ کلینیکی پزیشکی و جوانکاری لە هەولێر؛ بە سیستەمی زیرەکی ٤ هەنگاوی حجزکردن و پێشوازیکاری ٢٤/٧ بە AI.',
        liveUrl: 'https://baslune-clinicu.vercel.app/',
        liveCtaLabel: 'لینکی پڕۆژەکە',
        inspectCtaLabel: 'وردەکاری و گالێری پڕۆژە',
        coverImage: '/assets/merged/clinic-01.jpg',
        coverAlt: 'BASLUNE ClinicU — پلاتفۆرمی کلینیکی پزیشکی',
        highlights: [
          'تەندروستی',
          'پلاتفۆرمی وێب',
          'پێشوازی AI ٢٤/٧',
          'سێ زمانی (KU / AR / EN)',
        ],
        challengeHeading: 'ئاستەنگ و پێداویستی',
        challengeBody:
          'کلینیکەکانی هەولێر پێویستیان بە پلاتفۆرمێکی دیجیتاڵی پڕمتمانە هەیە کە بە هەر سێ زمان خزمەت بە نەخۆشەکان بکات، ئەنجامی ڕاستەقینەی کلینیکی نیشان بدات و حجزکردنی چاوپێکەوتن بە شێوەیەکی ئۆتۆماتیکی ڕێکبخات.',
        solutionHeading: 'چارەسەری BASLUNE',
        solutionBody:
          'پلاتفۆرمێکی تایبەتمەندی سێ زمانی (کوردی سۆرانی، عەرەبی، ئینگلیزی) بە پشتگیریی تەواوی RTL و LTR، سیستەمی ٤ هەنگاوی حجزکردن بە دڵنیاکردنەوەی واتسئەپ، پەڕەی پێش و پاشی ئەنجامەکان، و پێشوازیکاری پزیشکی ٢٤/٧ بە زیرەکی دەستکرد.',
        deliverablesHeading: 'کارە جێبەجێکراوەکان',
        deliverables: [
          'دیزاینی UI/UX',
          'گەشەپێدانی React + TypeScript',
          'ئەنیمەیشنی ورد',
          'چاتبۆتی زیرەکی AI',
          'بڵاوکردنەوە لەسەر Vercel Cloud',
        ],
        galleryLabel: 'گالێری بینراوی پڕۆژە',
        gallery: [
          {
            id: 'clinic-reception',
            number: '01',
            src: '/assets/merged/clinic-01.jpg',
            title: 'هۆڵی پێشوازی مەڕمەڕی BASLUNE ClinicU',
            caption: 'ڕووکاری سەرەکی و هەستێکی ئارام و لوکس بۆ پێشوازی لە نەخۆشەکان لە هەولێر.',
          },
          {
            id: 'clinic-dental',
            number: '02',
            src: '/assets/merged/clinic-02.jpg',
            title: 'ژووری چارەسەری ددانی مۆدێرن',
            caption: 'نیشاندانی ستانداردی کلینیکی و تەکنەلۆژیای پێشکەوتووی پزیشکی.',
          },
          {
            id: 'case-whitening',
            number: '03',
            src: '/assets/merged/clinic-03.jpg',
            title: 'ئەنجامی پێش و پاش — سپیکردنەوەی ددان',
            caption: 'بەشێکی تایبەت بۆ خستنەڕووی ئەنجامە ڕاستەقینەکانی کلینیک بە شێوەیەکی ڕوون.',
          },
        ],
      },
      {
        id: 'baslune-specialty-coffee',
        index: '06',
        filterCategories: ['website-design', 'brand-identity'],
        title: 'BASLUNE Specialty Coffee',
        category: 'ناسنامەی براند و دیزاینی وێبسایت',
        statusLabel: 'کۆنسێپتی دیزاینی AI-Assisted · ١٠ تابلۆ',
        description:
          'کۆنسێپتێکی تەواوی AI-Assisted کە براندسازی قاوەی تایبەت، پاکێجینگ، مێنۆ و دیزاینی وێبسایت لە ژێر ئاڕاستەکردنی هونەریی ورددا دەخاتە ڕوو.',
        disclaimer:
          'تێبینی: ئەمە پڕۆژەیەکی کۆنسێپت و دیمۆی AI-Assistedـە بۆ نیشاندانی ئاڕاستەکردنی براند و دیزاینی وێب، نەک کاری کڕیاری ڕاستەقینە.',
        liveUrl: 'https://baslune-specialty-coffee.ai.studio/',
        liveCtaLabel: 'لینکی پڕۆژەکە',
        inspectCtaLabel: 'بینینی ١٠ تابلۆی براند',
        coverImage: '/assets/merged/coffee-cover.jpg',
        coverAlt: 'BASLUNE Specialty Coffee — ناسنامەی براند و وێبسایت',
        highlights: [
          'ناسنامەی براند و مۆنۆگرام',
          '١٠ تابلۆی بینراوی پاکێجینگ',
          'مێنۆ و کوپی تایبەت',
          'وێبسایتی کۆنسێپتی ڕاستەوخۆ',
        ],
        deliverablesHeading: 'ناوەڕۆکی کۆنسێپت و وردەکاری',
        deliverables: [
          'ناسنامەی براندی تەواو، لۆگۆ، پاکێجینگی قاوە و مێنۆی چاپکراو',
          '١٠ تابلۆی بینراوی تەواو بۆ پاکێجینگ، کوپ و فەزای ناوەوەی کافێ',
          'وێبسایتی ڕاستەوخۆی کۆنسێپت لەسەر دێسکتۆپ و مۆبایل',
        ],
        galleryLabel: 'گالێری کۆنسێپت — ١٠ دیزاینی براندی قاوە',
        gallery: [
          { id: 'coffee-01', number: '01', src: '/assets/merged/coffee-01.jpg', title: 'سیستەمی تەواوی ناسنامەی براند', caption: 'لۆگۆی سەرەکی، مۆنۆگرامی هیلال، کۆدی ڕەنگ، کارتی بازرگانی، ستیکەری پاکێج و کوپ.' },
          { id: 'coffee-02', number: '02', src: '/assets/merged/coffee-02.jpg', title: 'ئەندازیاری ناوەوەی کافێی لوکس', caption: 'هێمای دیواری ڕووناککراوە، مێزی مەڕمەڕ و ڕووناکیی گەرم.' },
          { id: 'coffee-03', number: '03', src: '/assets/merged/coffee-03.jpg', title: 'پاکێجینگی قاوەی Single Origin', caption: 'کیسەی قاوەی ئیڤۆری بە مۆری زێڕینی هیلال و لەیبڵی تایبەت.' },
          { id: 'coffee-04', number: '04', src: '/assets/merged/coffee-04.jpg', title: 'کوپی تێیکئەوەی و بەرگی نەخشێنراو', caption: 'کوپی کاغەزی ئێسپرێسۆ و ئیڤۆری بە لۆگۆی BASLUNE.' },
          { id: 'coffee-05', number: '05', src: '/assets/merged/coffee-05.jpg', title: 'پێشکەشکردنی تەواوی بەرهەم لەسەر مێز', caption: 'تێکەڵکردنی پاکێجینگ، کوپی سیرامیک، لاتێی سارد و شیرینی بەیانیان.' },
          { id: 'coffee-06', number: '06', src: '/assets/merged/coffee-06.jpg', title: 'دیزاینی مێنۆی چاپکراو', caption: 'ڕێکخستنی تایپۆگرافی بۆ قاوەی گەرم، قاوەی سارد و زیادکراوەکان.' },
          { id: 'coffee-07', number: '07', src: '/assets/merged/coffee-07.jpg', title: 'گڵاسی لاتێی ساردی BASLUNE', caption: 'چاپی ڕوونی لۆگۆ و مانگی هیلال لەسەر شوشەی سارد.' },
          { id: 'coffee-08', number: '08', src: '/assets/merged/coffee-08.jpg', title: 'ئەزموونی بەیانیان و هاوسەنگی مێز', caption: 'ئاڕاستەی فۆتۆگرافیی براند بۆ وێبسایت و سۆشیال میدیا.' },
          { id: 'coffee-09', number: '09', src: '/assets/merged/coffee-09.jpg', title: 'کوپی سیرامیکی ئیمزای BASLUNE', caption: 'دیزاینی کوپ بە نوسینی ئێسپرێسۆ و هیلالی زێڕین.' },
          { id: 'coffee-10', number: '10', src: '/assets/merged/coffee-10.jpg', title: 'وردەکاری کوپی لێوار زێڕین', caption: 'هاوسەنگیی ڕەنگە سروشتییەکان لە نێوان تۆزی قاوە، زێڕ و ئیڤۆری.' },
        ],
      },
      {
        id: 'brand-identity-concept',
        index: '07',
        filterCategories: ['brand-identity'],
        title: 'کۆنسێپتەکانی ناسنامەی براند',
        category: 'دیزاینی دیجیتاڵی و براندسازی',
        statusLabel: 'کۆنسێپتی دیزاینی AI-Assisted',
        description:
          'نموونەی کۆنسێپتی یەکگرتووی AI-Assisted بۆ سیستەمی لۆگۆ، مۆنۆگرام، کارتی بازرگانی، ستەیشنەری و پاکێجینگ لە ژێر ئاڕاستەی هونەریدا.',
        inspectCtaLabel: 'بینینی کۆنسێپت',
        coverImage: '/assets/merged/concept-brand.jpg',
        coverAlt: 'کۆنسێپتەکانی ناسنامەی براند',
        highlights: ['مۆنۆگرامی سەرەکی', 'کۆدی ڕەنگەکان', 'کەرەستەی چاپ و پاکێجینگ'],
        deliverablesHeading: 'ناوەڕۆکی کۆنسێپت',
        deliverables: [
          'مۆنۆگرامی سەرەکی و مۆری براند',
          'کۆدی ڕەنگەکان و هاوسەنگی تایپۆگرافی',
          'کەرەستەی چاپ و پاکێجینگ',
        ],
        galleryLabel: 'ناسنامەی براند',
        gallery: [{ id: 'concept-b1', number: '01', src: '/assets/merged/concept-brand.jpg', title: 'کۆنسێپتەکانی ناسنامەی براند' }],
      },
      {
        id: 'graphic-design-concept',
        index: '08',
        filterCategories: ['graphic-design'],
        title: 'کۆنسێپتی دیزاینی گرافیک',
        category: 'دیزاینی گرافیک',
        statusLabel: 'دیزاینی تاقیکاری',
        description:
          'پۆستەری مینیماڵیست، بانەری ڕیکلامی و پێکهاتەی تایپۆگرافیی هونەری بۆ ناساندنی براند.',
        inspectCtaLabel: 'بینینی کۆنسێپت',
        coverImage: '/assets/merged/concept-graphic.jpg',
        coverAlt: 'کۆنسێپتی دیزاینی گرافیک',
        highlights: ['پۆستەری ئەندازەیی', 'پاکێجینگی تایبەت', 'بانەری ئیدیتۆریاڵ'],
        deliverablesHeading: 'ناوەڕۆکی کۆنسێپت',
        deliverables: [
          'پۆستەری گرافیکی و پێکهاتەی ئەندازەیی',
          'پاکێجینگی بەرهەمی تایبەت و مێنۆی چاپکراو',
          'بانەری براند و وێنەی ئیدیتۆریاڵ',
        ],
        galleryLabel: 'دیزاینی گرافیک',
        gallery: [{ id: 'concept-g1', number: '01', src: '/assets/merged/concept-graphic.jpg', title: 'کۆنسێپتی دیزاینی گرافیک' }],
      },
      {
        id: 'social-media-concept',
        index: '09',
        filterCategories: ['social-media'],
        title: 'کۆنسێپتی دیزاینی سۆشیال میدیا',
        category: 'سۆشیال میدیا و کەمپەین',
        statusLabel: 'کۆنسێپتی دیزاینی AI-Assisted',
        description:
          'سیستەمی یەکگرتووی پۆست و ستۆری و ڕۆژژمێری ناوەڕۆک کە بە ڕەوتی AI-Assisted و ڕێکخستنی گریدی ٩-خانەیی ئامادەکراوە.',
        inspectCtaLabel: 'بینینی کۆنسێپت',
        coverImage: '/assets/merged/concept-social.jpg',
        coverAlt: 'کۆنسێپتی دیزاینی سۆشیال میدیا',
        highlights: ['گریدی ئینستاگرام', 'ڕۆژژمێری کەمپەین', 'تایپۆگرافی یەکگرتوو'],
        deliverablesHeading: 'ناوەڕۆکی کۆنسێپت',
        deliverables: [
          'ئەندازیاری بینراوی گریدی ئینستاگرام و ستۆرییەکان',
          'ڕۆژژمێری مانگانەی ناوەڕۆک و کەمپەین',
          'هاوسەنگیی تایپۆگرافی و ڕەنگ لە هەموو پۆستەکاندا',
        ],
        galleryLabel: 'سۆشیال میدیا',
        gallery: [{ id: 'concept-s1', number: '01', src: '/assets/merged/concept-social.jpg', title: 'کۆنسێپتی دیزاینی سۆشیال میدیا' }],
      },
      {
        id: 'website-design-concept',
        index: '10',
        filterCategories: ['website-design'],
        title: 'کۆنسێپتی دیزاینی وێبسایت',
        category: 'گەشەپێدانی وێب و ئەزموونی دیجیتاڵی',
        statusLabel: 'دیزاینی تاقیکاری',
        description:
          'نموونەی ڕووکاری وێبسایتی لوکس لەسەر دێسکتۆپ و مۆبایل بە تەرکیز لەسەر خێرایی، ڕوونیی پێکهاتە و ئەزموونی بەکارهێنەر.',
        inspectCtaLabel: 'بینینی کۆنسێپت',
        coverImage: '/assets/merged/concept-website.jpg',
        coverAlt: 'کۆنسێپتی دیزاینی وێبسایت',
        highlights: ['ڕێسپۆنسیڤ دێسکتۆپ و مۆبایل', 'ڕیزبەندیی ڕوون', 'دیزاینی هاوسەنگ'],
        deliverablesHeading: 'ناوەڕۆکی کۆنسێپت',
        deliverables: [
          'ڕووکاری دێسکتۆپ و مۆبایلی تەواو ڕێسپۆنسیڤ',
          'ڕیزبەندیی ڕوونی بەشەکان و کارلێکی ئاسان',
          'دیزاینی هاوسەنگ و بێ ئاڵۆزی بۆ بینەر',
        ],
        galleryLabel: 'دیزاینی وێبسایت',
        gallery: [{ id: 'concept-w1', number: '01', src: '/assets/merged/concept-website.jpg', title: 'کۆنسێپتی دیزاینی وێبسایت' }],
      },
    ],
  },

  en: {
    filters: [
      { key: 'all', label: 'All Work' },
      { key: 'website-design', label: 'Website Design' },
      { key: 'brand-identity', label: 'Brand Identity' },
      { key: 'graphic-design', label: 'Graphic Design' },
      { key: 'social-media', label: 'Social Media Design' },
    ],
    featuredHeading: 'Live Platforms & Interactive Galleries',
    featuredSubheading:
      'Production builds and full-scale studio concepts complete with high-resolution interactive galleries and live deployments.',
    conceptsHeading: 'Discipline Concept Directions',
    conceptsSubheading:
      'Focused visual exploration across Brand Identity, Graphic Design, Social Media Systems, and Website Interfaces.',
    emptyState: 'No portfolio items match the selected category.',
    modal: {
      closeLabel: 'Close',
      previousLabel: 'Previous',
      nextLabel: 'Next',
      startSimilarCta: 'Start a Similar Project',
      overviewHeading: 'Project Overview',
    },
    projects: [
      {
        id: 'baslune-commerce',
        index: '03',
        filterCategories: ['website-design'],
        title: 'BASLUNE Commerce',
        category: 'E-commerce & Digital Experience · Trilingual (KU / AR / EN)',
        statusLabel: 'Live Platform · 11 Visuals',
        description:
          'BASLUNE Commerce is a premium multilingual e-commerce website designed to showcase a modern online shopping experience with RTL and LTR layouts.',
        liveUrl: 'https://baslune-commerce.vercel.app/',
        liveCtaLabel: 'View Live Project',
        inspectCtaLabel: 'Explore Project Gallery',
        coverImage: '/assets/merged/commerce-live.jpg',
        coverAlt: 'BASLUNE Commerce — Live Multilingual Storefront',
        highlights: [
          'Premium E-commerce UI/UX',
          'Product Catalog & Filtering',
          'Shopping Cart Flow',
          'Mobile-first KU / AR / EN',
        ],
        detailsHeading: 'Digital Storefront Architecture',
        detailsBody:
          'Built with restrained editorial typography and crisp hierarchy, BASLUNE Commerce unites curated collections across apparel, personal tech, home objects, and skincare with effortless search, filtering, and cart interaction across Kurdish Sorani, Arabic, and English.',
        deliverablesHeading: 'Core Experience & Capabilities',
        deliverables: [
          'Premium e-commerce UI/UX design',
          'Product catalog & product categories',
          'Product search & filtering',
          'Shopping cart experience',
          'Mobile-first RTL & LTR (KU / AR / EN)',
        ],
        galleryLabel: 'Product & Editorial Showcase',
        gallery: [
          { id: 'com-00', number: '00', src: '/assets/merged/commerce-live.jpg', title: 'BASLUNE Commerce Live Storefront' },
          { id: 'com-01', number: '01', src: '/assets/merged/commerce-01.jpg', title: 'Boutique Fashion & Leather Carryall' },
          { id: 'com-02', number: '02', src: '/assets/merged/commerce-02.jpg', title: 'Tailored Apparel & Wardrobe Edit' },
          { id: 'com-03', number: '03', src: '/assets/merged/commerce-03.jpg', title: 'Minimalist Leather & Suede Footwear' },
          { id: 'com-04', number: '04', src: '/assets/merged/commerce-04.jpg', title: 'Heritage Leather Strap Timepiece' },
          { id: 'com-05', number: '05', src: '/assets/merged/commerce-05.jpg', title: 'Curated Personal Tech & Audio' },
          { id: 'com-06', number: '06', src: '/assets/merged/commerce-06.jpg', title: 'Frosted Skincare & Beauty Collection' },
          { id: 'com-07', number: '07', src: '/assets/merged/commerce-07.jpg', title: 'Walnut Credenza & Ceramic Vessels' },
          { id: 'com-08', number: '08', src: '/assets/merged/commerce-08.jpg', title: 'Home Fragrance & Linen Table Edit' },
          { id: 'com-09', number: '09', src: '/assets/merged/commerce-09.jpg', title: 'Cashmere Scarf, Tote & Fragrance Pairing' },
          { id: 'com-10', number: '10', src: '/assets/merged/commerce-10.jpg', title: 'Signature Ivory Gift Box & Unboxing' },
        ],
      },
      {
        id: 'baslune-real-estate-platform',
        index: '04',
        filterCategories: ['website-design'],
        title: 'BASLUNE Real Estate Platform',
        category: 'Luxury Real Estate · Web Platform · Trilingual (KU / AR / EN)',
        statusLabel: 'Live Platform · 11 Visuals',
        description:
          'A modern real estate digital experience designed with a premium visual identity, elegant architectural layouts, and a user-focused property showcase.',
        liveUrl: 'https://baslune-realest.vercel.app/',
        liveCtaLabel: 'View Live Project',
        inspectCtaLabel: 'Architectural Gallery',
        coverImage: '/assets/merged/realestate-live.jpg',
        coverAlt: 'BASLUNE Real Estate Platform Showcase',
        highlights: [
          '10-Plate Architectural Gallery',
          'Trilingual Property Listings',
          'Editorial Property Layouts',
          'Responsive Desktop & Mobile',
        ],
        galleryLabel: 'Architectural Showcase Gallery',
        gallery: [
          { id: 're-00', number: '00', src: '/assets/merged/realestate-live.jpg', title: 'BASLUNE Real Estate Live Interface' },
          { id: 're-01', number: '01', src: '/assets/merged/realestate-01.jpg', title: 'BASLUNE Estates Architectural Gallery' },
          { id: 're-02', number: '02', src: '/assets/merged/realestate-02.jpg', title: 'Erbil Towers Evening Boulevard' },
          { id: 're-03', number: '03', src: '/assets/merged/realestate-03.jpg', title: 'Skyline Penthouse Living Suite' },
          { id: 're-04', number: '04', src: '/assets/merged/realestate-04.jpg', title: 'Waterfront Concrete Residence' },
          { id: 're-05', number: '05', src: '/assets/merged/realestate-05.jpg', title: 'Limestone Villa & Pool Terrace' },
          { id: 're-06', number: '06', src: '/assets/merged/realestate-06.jpg', title: 'Double-Height Marble Salon' },
          { id: 're-07', number: '07', src: '/assets/merged/realestate-07.jpg', title: 'Walnut & Nero Marquina Kitchen' },
          { id: 're-08', number: '08', src: '/assets/merged/realestate-08.jpg', title: 'Travertine Boutique Residences' },
          { id: 're-09', number: '09', src: '/assets/merged/realestate-09.jpg', title: 'Bronze & Glass Landmark Plaza' },
          { id: 're-10', number: '10', src: '/assets/merged/realestate-10.jpg', title: 'Panoramic Master Suite' },
        ],
      },
      {
        id: 'baslune-clinicu',
        index: '05',
        filterCategories: ['website-design'],
        title: 'BASLUNE ClinicU',
        category: 'Healthcare · Web Platform · AI Receptionist · Trilingual',
        statusLabel: 'Case Study · 3 Visuals',
        description:
          'A luxury trilingual medical and aesthetic clinic platform for Erbil featuring a smart 4-step appointment flow and an always-on 24/7 AI Medical Receptionist.',
        liveUrl: 'https://baslune-clinicu.vercel.app/',
        liveCtaLabel: 'View Live Project',
        inspectCtaLabel: 'View Case Study & Gallery',
        coverImage: '/assets/merged/clinic-01.jpg',
        coverAlt: 'BASLUNE ClinicU Marble Reception Suite',
        highlights: [
          'Healthcare',
          'Web Platform',
          '24/7 AI Receptionist',
          'Trilingual (KU / AR / EN)',
        ],
        challengeHeading: 'The Challenge',
        challengeBody:
          'Clinics in Erbil need a high-trust digital presence that handles trilingual patients, showcases real clinical results, and automates appointment booking.',
        solutionHeading: 'The BASLUNE Solution',
        solutionBody:
          'A custom trilingual (Kurdish Sorani, Arabic, English) web platform with full RTL/LTR support, fluid micro-interactions, an interactive 4-step booking flow with WhatsApp confirmation, a Before & After results showcase, and an always-on AI Medical Receptionist.',
        deliverablesHeading: 'Key Deliverables',
        deliverables: [
          'UI/UX Design',
          'React + TypeScript Development',
          'Motion Interactions',
          'AI Chatbot Integration',
          'Vercel Cloud Deployment',
        ],
        galleryLabel: 'Clinical & Platform Gallery',
        gallery: [
          {
            id: 'clinic-reception',
            number: '01',
            src: '/assets/merged/clinic-01.jpg',
            title: 'BASLUNE ClinicU — Marble Reception Suite',
            caption: 'Architectural hospitality arrival experience setting immediate clinical trust.',
          },
          {
            id: 'clinic-dental',
            number: '02',
            src: '/assets/merged/clinic-02.jpg',
            title: 'Modern Dental Treatment Suite',
            caption: 'Precision medical suite visual highlighting clean instrumentation and calm ergonomics.',
          },
          {
            id: 'case-whitening',
            number: '03',
            src: '/assets/merged/clinic-03.jpg',
            title: 'Before & After Clinical Showcase',
            caption: 'Transparent comparison view presenting real aesthetic teeth whitening outcomes.',
          },
        ],
      },
      {
        id: 'baslune-specialty-coffee',
        index: '06',
        filterCategories: ['website-design', 'brand-identity'],
        title: 'BASLUNE Specialty Coffee',
        category: 'Brand Identity & Website Concept',
        statusLabel: 'AI-Assisted Design Concept · 10 Plates',
        description:
          'An art-directed AI-assisted brand and website concept exploring specialty coffee identity, packaging systems, printed menus, and web direction.',
        disclaimer:
          'AI-Assisted Concept & Demo Showcase — created to demonstrate brand art direction, curation, and web design capabilities, not a commercial client engagement.',
        liveUrl: 'https://baslune-specialty-coffee.ai.studio/',
        liveCtaLabel: 'View Live Project',
        inspectCtaLabel: 'Explore 10 Case Study Plates',
        coverImage: '/assets/merged/coffee-cover.jpg',
        coverAlt: 'BASLUNE Specialty Coffee Brand Identity & Website Concept',
        highlights: [
          'Brand Identity & Monogram',
          '10 Art-Directed Plates',
          'Packaging & Printed Menus',
          'Interactive Web Concept',
        ],
        deliverablesHeading: 'Concept Scope & Focus',
        deliverables: [
          'End-to-end brand identity system, monogram, packaging, and printed menus',
          '10 art-directed visual plates across packaging, glassware, and spatial concept',
          'Live interactive website concept accessible across desktop and mobile',
        ],
        galleryLabel: 'Case Study Plates — 10 Visual Deliverables',
        gallery: [
          { id: 'coffee-01', number: '01', src: '/assets/merged/coffee-01.jpg', title: 'Complete Brand Identity Board', caption: 'Primary wordmark, crescent monogram, color palette, stationery, stickers, and roast packaging.' },
          { id: 'coffee-02', number: '02', src: '/assets/merged/coffee-02.jpg', title: 'Flagship Cafe Interior Direction', caption: 'Minimalist marble counter, warm travertine walls, and illuminated crescent signage.' },
          { id: 'coffee-03', number: '03', src: '/assets/merged/coffee-03.jpg', title: 'Single Origin Roast Packaging', caption: 'Warm ivory matte pouches with champagne foil crescent seal and dark roast labels.' },
          { id: 'coffee-04', number: '04', src: '/assets/merged/coffee-04.jpg', title: 'Takeaway Cup & Embossed Sleeve', caption: 'Sculpted lids paired with ivory cups and tactile suede-textured blind-debossed sleeves.' },
          { id: 'coffee-05', number: '05', src: '/assets/merged/coffee-05.jpg', title: 'Full Table Product Presentation', caption: 'Cohesive interplay across retail roast bags, ceramic tableware, iced glass, and pastry service.' },
          { id: 'coffee-06', number: '06', src: '/assets/merged/coffee-06.jpg', title: 'Editorial Printed Menu System', caption: 'Structured typography for Hot Coffee, Iced Coffee, and Extras framed in fine champagne rules.' },
          { id: 'coffee-07', number: '07', src: '/assets/merged/coffee-07.jpg', title: 'Chilled Glassware Application', caption: 'Crisp wordmark and crescent mark applied to specialty iced coffee glassware.' },
          { id: 'coffee-08', number: '08', src: '/assets/merged/coffee-08.jpg', title: 'Hospitality & Editorial Art Direction', caption: 'Natural daylight photography direction crafted for web hero banners and social storytelling.' },
          { id: 'coffee-09', number: '09', src: '/assets/merged/coffee-09.jpg', title: 'Signature Ceramic Tableware', caption: 'Warm ivory porcelain cup featuring balanced BASLUNE serif typography and gold crescent emblem.' },
          { id: 'coffee-10', number: '10', src: '/assets/merged/coffee-10.jpg', title: 'Gold-Rim Porcelain Detail', caption: 'Fine champagne rim finish echoing the studio palette across tactile dining touchpoints.' },
        ],
      },
      {
        id: 'brand-identity-concept',
        index: '07',
        filterCategories: ['brand-identity'],
        title: 'Brand Identity Concepts',
        category: 'Digital Design & Branding',
        statusLabel: 'AI-Assisted Design Concept',
        description:
          'An art-directed AI-assisted visual identity concept uniting logomarks, circular seals, color systems, typography sheets, and stationery.',
        inspectCtaLabel: 'Inspect Concept',
        coverImage: '/assets/merged/concept-brand.jpg',
        coverAlt: 'BASLUNE Brand Identity Concepts',
        highlights: ['Wordmark & Monogram', 'Embossed Stationery', 'Palette & Type Guidelines'],
        deliverablesHeading: 'Concept Scope & Focus',
        deliverables: [
          'Primary wordmark, circular seal, and monogram hierarchy',
          'Embossed stationery suite and custom packaging direction',
          'Documented palette and typographic pairing guidelines',
        ],
        galleryLabel: 'Brand Identity Concept',
        gallery: [{ id: 'concept-b1', number: '01', src: '/assets/merged/concept-brand.jpg', title: 'Brand Identity Concepts' }],
      },
      {
        id: 'graphic-design-concept',
        index: '08',
        filterCategories: ['graphic-design'],
        title: 'Graphic Design Concepts',
        category: 'Digital & Print Design',
        statusLabel: 'Experimental Design',
        description:
          'Minimalist editorial posters, foil-accented promotional compositions, and disciplined print typography concepts.',
        inspectCtaLabel: 'Inspect Concept',
        coverImage: '/assets/merged/concept-graphic.jpg',
        coverAlt: 'BASLUNE Graphic Design Concepts',
        highlights: ['Geometric Posters', 'Luxury Packaging Sleeves', 'Editorial Campaign Visuals'],
        deliverablesHeading: 'Concept Scope & Focus',
        deliverables: [
          'Minimalist geometric poster compositions',
          'Luxury packaging sleeves and deckled-edge print layouts',
          'Editorial campaign banners and promotional visuals',
        ],
        galleryLabel: 'Graphic Design Concept',
        gallery: [{ id: 'concept-g1', number: '01', src: '/assets/merged/concept-graphic.jpg', title: 'Graphic Design Concepts' }],
      },
      {
        id: 'social-media-concept',
        index: '09',
        filterCategories: ['social-media'],
        title: 'Social Media Design Concepts',
        category: 'Digital Content Systems',
        statusLabel: 'AI-Assisted Design Concept',
        description:
          'An AI-assisted visual system spanning cohesive mobile feed grids, content calendars, story templates, and campaign direction.',
        inspectCtaLabel: 'Inspect Concept',
        coverImage: '/assets/merged/concept-social.jpg',
        coverAlt: 'BASLUNE Social Media Design Concepts',
        highlights: ['9-Grid Rhythm & Stories', 'Content Calendar Architecture', 'Visual Consistency'],
        deliverablesHeading: 'Concept Scope & Focus',
        deliverables: [
          'Cohesive 9-grid mobile feed rhythm and story templates',
          'Structured monthly content planning architecture',
          'Consistent typographic hierarchy across digital channels',
        ],
        galleryLabel: 'Social Media Concept',
        gallery: [{ id: 'concept-s1', number: '01', src: '/assets/merged/concept-social.jpg', title: 'Social Media Design Concepts' }],
      },
      {
        id: 'website-design-concept',
        index: '10',
        filterCategories: ['website-design'],
        title: 'Website Design Concepts',
        category: 'Web Development & UI/UX',
        statusLabel: 'Experimental Design',
        description:
          'Responsive desktop and mobile web interface concepts focused on editorial clarity, fast rendering, and effortless navigation.',
        inspectCtaLabel: 'Inspect Concept',
        coverImage: '/assets/merged/concept-website.jpg',
        coverAlt: 'BASLUNE Website Design Concepts',
        highlights: ['Desktop & Mobile Responsive', 'Clear Content Hierarchy', 'Distraction-Free Flow'],
        deliverablesHeading: 'Concept Scope & Focus',
        deliverables: [
          'Desktop and mobile responsive architecture',
          'Clear content hierarchy and tactile button interactions',
          'Accessible contrast and distraction-free browsing flow',
        ],
        galleryLabel: 'Website Design Concept',
        gallery: [{ id: 'concept-w1', number: '01', src: '/assets/merged/concept-website.jpg', title: 'Website Design Concepts' }],
      },
    ],
  },

  ar: {
    filters: [
      { key: 'all', label: 'كل الأعمال' },
      { key: 'website-design', label: 'تصميم المواقع' },
      { key: 'brand-identity', label: 'الهوية البصرية' },
      { key: 'graphic-design', label: 'التصميم الجرافيكي' },
      { key: 'social-media', label: 'تصميم السوشيال ميديا' },
    ],
    featuredHeading: 'المنصات الحية ومعارض المشاريع',
    featuredSubheading:
      'منصات منجزة ومفاهيم استوديو متكاملة مزودة بمعارض صور تفاعلية وتفاصيل هندسية للتجربة.',
    conceptsHeading: 'مفاهيم التصميم حسب التخصص',
    conceptsSubheading:
      'نماذج بصرية متخصصة في بناء الهوية، التصميم الجرافيكي، السوشيال ميديا، وواجهات المواقع.',
    emptyState: 'لا توجد مشاريع مطابقة لهذا التصنيف.',
    modal: {
      closeLabel: 'إغلاق',
      previousLabel: 'السابق',
      nextLabel: 'التالي',
      startSimilarCta: 'ابدأ مشروعاً مشابهاً',
      overviewHeading: 'نظرة عامة على المشروع',
    },
    projects: [
      {
        id: 'baslune-commerce',
        index: '03',
        filterCategories: ['website-design'],
        title: 'BASLUNE Commerce',
        category: 'التجارة الإلكترونية · ثلاثي اللغات (KU / AR / EN)',
        statusLabel: 'منصة حية · ١١ صورة',
        description:
          'موقع تجارة إلكترونية فاخر متعدد اللغات صُمم لاستعراض تجربة تسوق رقمية حديثة بدعم كامل لتخطيطات RTL وLTR.',
        liveUrl: 'https://baslune-commerce.vercel.app/',
        liveCtaLabel: 'زيارة المشروع المباشر',
        inspectCtaLabel: 'استعراض المعرض والتفاصيل',
        coverImage: '/assets/merged/commerce-live.jpg',
        coverAlt: 'BASLUNE Commerce — متجر إلكتروني متعدد اللغات',
        highlights: [
          'تصميم UI/UX فاخر',
          'كتالوج وبحث متقدم',
          'سلة تسوق سلسة',
          'متجاوب KU / AR / EN',
        ],
        detailsHeading: 'تجربة المتجر الرقمي',
        detailsBody:
          'يجمع BASLUNE Commerce بين الأناقة البصرية وسرعة التصفح عبر أقسام الأزياء، الإلكترونيات، مستلزمات المنزل، والعناية بالجمال مع دعم متكامل للغة الكوردية السورانية والعربية والإنجليزية.',
        deliverablesHeading: 'أبرز المزايا والخصائص',
        deliverables: [
          'تصميم واجهة وتجربة تسوق فاخرة (UI/UX)',
          'كتالوج منتجات وتصنيفات منظمة',
          'بحث وتصفية فورية للمنتجات',
          'تجربة سلة تسوق سلسة وحديثة',
          'تصميم متجاوب بثلاث لغات (KU / AR / EN)',
        ],
        galleryLabel: 'معرض المنتجات والهوية البصرية',
        gallery: [
          { id: 'com-00', number: '00', src: '/assets/merged/commerce-live.jpg', title: 'واجهة متجر BASLUNE Commerce المباشرة' },
          { id: 'com-01', number: '01', src: '/assets/merged/commerce-01.jpg', title: 'تشكيلة الأزياء والحقائب الجلدية' },
          { id: 'com-02', number: '02', src: '/assets/merged/commerce-02.jpg', title: 'أزياء مصممة بعناية وتنسيق عصري' },
          { id: 'com-03', number: '03', src: '/assets/merged/commerce-03.jpg', title: 'أحذية جلدية بتصميم مينيماڵ' },
          { id: 'com-04', number: '04', src: '/assets/merged/commerce-04.jpg', title: 'ساعة كلاسيكية بسوار جلدي فاخر' },
          { id: 'com-05', number: '05', src: '/assets/merged/commerce-05.jpg', title: 'تقنيات شخصية وأجهزة صوتية' },
          { id: 'com-06', number: '06', src: '/assets/merged/commerce-06.jpg', title: 'مجموعة العناية بالبشرة والجمال' },
          { id: 'com-07', number: '07', src: '/assets/merged/commerce-07.jpg', title: 'قطع منزلية وخزف معاصر' },
          { id: 'com-08', number: '08', src: '/assets/merged/commerce-08.jpg', title: 'عطور منزلية وتنسيق المائدة' },
          { id: 'com-09', number: '09', src: '/assets/merged/commerce-09.jpg', title: 'إكسسوارات وتنسيق الهدايا الفاخرة' },
          { id: 'com-10', number: '10', src: '/assets/merged/commerce-10.jpg', title: 'تغليف الهدايا العاجي وتجربة الفتح' },
        ],
      },
      {
        id: 'baslune-real-estate-platform',
        index: '04',
        filterCategories: ['website-design'],
        title: 'BASLUNE Real Estate Platform',
        category: 'العقارات الفاخرة · منصة ويب · ثلاثي اللغات (KU / AR / EN)',
        statusLabel: 'منصة حية · ١١ صورة',
        description:
          'تجربة رقمية حديثة للعقارات صُممت بهوية بصرية فاخرة، وتخطيطات معمارية أنيقة، ومعرض عقاري يركز على سهولة التصفح.',
        liveUrl: 'https://baslune-realest.vercel.app/',
        liveCtaLabel: 'زيارة المشروع المباشر',
        inspectCtaLabel: 'المعرض المعماري',
        coverImage: '/assets/merged/realestate-live.jpg',
        coverAlt: 'منصة BASLUNE العقارية',
        highlights: [
          'معرض معماري من ١٠ صور',
          'قوائم عقارية ثلاثية اللغات',
          'تصميم مخصص للمشروعات',
          'متوافق مع جميع الشاشات',
        ],
        galleryLabel: 'المعرض المعماري للمشروع',
        gallery: [
          { id: 're-00', number: '00', src: '/assets/merged/realestate-live.jpg', title: 'واجهة منصة BASLUNE العقارية' },
          { id: 're-01', number: '01', src: '/assets/merged/realestate-01.jpg', title: 'معرض BASLUNE Estates المعماري' },
          { id: 're-02', number: '02', src: '/assets/merged/realestate-02.jpg', title: 'أبراج أربيل في المساء' },
          { id: 're-03', number: '03', src: '/assets/merged/realestate-03.jpg', title: 'جناح بنتهاوس مطل على المدينة' },
          { id: 're-04', number: '04', src: '/assets/merged/realestate-04.jpg', title: 'إقامة خرسانية حديثة على الواجهة المائية' },
          { id: 're-05', number: '05', src: '/assets/merged/realestate-05.jpg', title: 'فيلا من الحجر الجيري مع مسبح' },
          { id: 're-06', number: '06', src: '/assets/merged/realestate-06.jpg', title: 'صالون رخامي بارتفاع مزدوج' },
          { id: 're-07', number: '07', src: '/assets/merged/realestate-07.jpg', title: 'مطبخ خشب الجوز والرخام الأسود' },
          { id: 're-08', number: '08', src: '/assets/merged/realestate-08.jpg', title: 'واجهات سكنية من الترافرتين' },
          { id: 're-09', number: '09', src: '/assets/merged/realestate-09.jpg', title: 'برج الزجاج والبرونز التجاري' },
          { id: 're-10', number: '10', src: '/assets/merged/realestate-10.jpg', title: 'جناح رئيسي بإطلالة بانورامية' },
        ],
      },
      {
        id: 'baslune-clinicu',
        index: '05',
        filterCategories: ['website-design'],
        title: 'BASLUNE ClinicU',
        category: 'الرعاية الصحية · منصة ويب · موظف استقبال AI',
        statusLabel: 'دراسة حالة · ٣ صور',
        description:
          'منصة رقمية فاخرة ثلاثية اللغات لعيادة طبية وتجميلية في أربيل، مزودة بنظام حجز ذكي من ٤ خطوات وموظف استقبال طبي بالذكاء الاصطناعي على مدار الساعة.',
        liveUrl: 'https://baslune-clinicu.vercel.app/',
        liveCtaLabel: 'زيارة المشروع المباشر',
        inspectCtaLabel: 'تفاصيل المشروع والمعرض',
        coverImage: '/assets/merged/clinic-01.jpg',
        coverAlt: 'ردهة الاستقبال الرخامية — BASLUNE ClinicU',
        highlights: [
          'الرعاية الصحية',
          'منصة ويب',
          'موظف استقبال AI',
          'ثلاثي اللغات (KU / AR / EN)',
        ],
        challengeHeading: 'التحدي',
        challengeBody:
          'تحتاج العيادات في أربيل إلى حضور رقمي عالي الموثوقية يخدم المرضى بثلاث لغات، ويعرض نتائج سريرية حقيقية، ويؤتمت حجز المواعيد بسلاسة.',
        solutionHeading: 'حل BASLUNE',
        solutionBody:
          'منصة ويب مخصصة بثلاث لغات (الكوردية السورانية، العربية، الإنجليزية) مع دعم كامل لاتجاهي RTL وLTR، ومسار حجز من ٤ خطوات مع تأكيد عبر واتساب، ومعرض نتائج قبل وبعد، وموظف استقبال طبي ذكي متاح دائماً.',
        deliverablesHeading: 'المخرجات الرئيسية',
        deliverables: [
          'تصميم UI/UX',
          'تطوير React + TypeScript',
          'تفاعلات حركية سلسة',
          'تكامل روبوت الدردشة AI',
          'النشر السحابي عبر Vercel',
        ],
        galleryLabel: 'معرض العيادة والمنصة',
        gallery: [
          {
            id: 'clinic-reception',
            number: '01',
            src: '/assets/merged/clinic-01.jpg',
            title: 'ردهة الاستقبال الرخامية — BASLUNE ClinicU',
            caption: 'تجربة استقبال معمارية فاخرة تعزز الثقة الطبية منذ اللحظة الأولى.',
          },
          {
            id: 'clinic-dental',
            number: '02',
            src: '/assets/merged/clinic-02.jpg',
            title: 'جناح علاج الأسنان الحديث',
            caption: 'توثيق بصري لمعايير التعقيم والبيئة العلاجية الهادئة والمتطورة.',
          },
          {
            id: 'case-whitening',
            number: '03',
            src: '/assets/merged/clinic-03.jpg',
            title: 'معرض النتائج السريرية — قبل وبعد',
            caption: 'عرض مقارن واضح يبرز نتائج تبييض الأسنان التجميلية الواقعية.',
          },
        ],
      },
      {
        id: 'baslune-specialty-coffee',
        index: '06',
        filterCategories: ['website-design', 'brand-identity'],
        title: 'BASLUNE Specialty Coffee',
        category: 'الهوية البصرية ومفهوم الموقع',
        statusLabel: 'مفهوم تصميم بمساعدة AI · ١٠ لوحات',
        description:
          'مفهوم متكامل موجّه فنياً بمساعدة الذكاء الاصطناعي يستكشف بناء علامة قهوة مختصة والتغليف والقوائم المطبوعة وتجربة الموقع الرقمي.',
        disclaimer:
          'مشروع مفاهيمي بمساعدة الذكاء الاصطناعي (Concept / Demo) لاستعراض التوجيه الفني وبناء الهوية وتصميم المواقع، ولا يمثل عملاً تجارياً لعميل فعلي.',
        liveUrl: 'https://baslune-specialty-coffee.ai.studio/',
        liveCtaLabel: 'زيارة المشروع المباشر',
        inspectCtaLabel: 'استعراض ١٠ لوحات بصرية',
        coverImage: '/assets/merged/coffee-cover.jpg',
        coverAlt: 'BASLUNE Specialty Coffee — الهوية البصرية والموقع',
        highlights: [
          'نظام الهوية والمونوغرام',
          '١٠ لوحات بصرية متكاملة',
          'التغليف والقوائم المطبوعة',
          'تجربة موقع حي متجاوب',
        ],
        deliverablesHeading: 'نطاق المفهوم والتفاصيل',
        deliverables: [
          'نظام هوية بصرية متكامل يشمل الشعار والتغليف والقوائم المطبوعة',
          '١٠ لوحات بصرية متكاملة للمنتجات والأكواب والتصميم الداخلي',
          'تجربة موقع إلكتروني حي متجاوب لسطح المكتب والهاتف',
        ],
        galleryLabel: 'لوحات دراسة الحالة — ١٠ تصاميم بصرية',
        gallery: [
          { id: 'coffee-01', number: '01', src: '/assets/merged/coffee-01.jpg', title: 'لوحة الهوية البصرية الكاملة', caption: 'الشعار الرئيسي، رمز الهلال، لوحة الألوان، بطاقات العمل، والتغليف.' },
          { id: 'coffee-02', number: '02', src: '/assets/merged/coffee-02.jpg', title: 'التصميم الداخلي للمقهى الفاخر', caption: 'رخام دافئ، إضاءة معمارية هادئة، وشعار الهلال المضيء على الجدار.' },
          { id: 'coffee-03', number: '03', src: '/assets/merged/coffee-03.jpg', title: 'تغليف حبوب القهوة المختصة', caption: 'أكياس عاجية بختم الهلال الذهبي وتفاصيل التحميص.' },
          { id: 'coffee-04', number: '04', src: '/assets/merged/coffee-04.jpg', title: 'أكواب التقديم الخارجي والأكمام المنقوشة', caption: 'أكواب عاجية وأكمام مخملية محفورة بشعار BASLUNE.' },
          { id: 'coffee-05', number: '05', src: '/assets/merged/coffee-05.jpg', title: 'عرض المنتجات المتكامل على الطاولة', caption: 'انسجام تام بين أكياس القهوة والكوب الخزفي والقهوة المثلجة.' },
          { id: 'coffee-06', number: '06', src: '/assets/merged/coffee-06.jpg', title: 'تصميم قائمة الطعام والمشروبات المطبوعة', caption: 'تنسيق طباعي أنيق للقهوة الساخنة والباردة بإطار ذهبي رفيع.' },
          { id: 'coffee-07', number: '07', src: '/assets/merged/coffee-07.jpg', title: 'أكواب الزجاج للقهوة المثلجة', caption: 'تطبيق الشعار ورمز الهلال بدقة على الزجاج الشفاف.' },
          { id: 'coffee-08', number: '08', src: '/assets/merged/coffee-08.jpg', title: 'التوجيه الفني لضيافة الصباح', caption: 'تصوير بإضاءة طبيعية يبرز دفء الهوية البصرية.' },
          { id: 'coffee-09', number: '09', src: '/assets/merged/coffee-09.jpg', title: 'الأكواب الخزفية الموقعة باسم العلامة', caption: 'خزف عاجي دافئ يحمل شعار BASLUNE ورمز الهلال الذهبي.' },
          { id: 'coffee-10', number: '10', src: '/assets/merged/coffee-10.jpg', title: 'تفاصيل الكوب الخزفي بحافة ذهبية', caption: 'لمسة ذهبية دقيقة على حافة الكوب تعكس فخامة الهوية البصرية.' },
        ],
      },
      {
        id: 'brand-identity-concept',
        index: '07',
        filterCategories: ['brand-identity'],
        title: 'مفاهيم الهوية البصرية',
        category: 'التصميم الرقمي وبناء العلامة',
        statusLabel: 'مفهوم تصميم بمساعدة AI',
        description:
          'نموذج متكامل بمساعدة الذكاء الاصطناعي لنظام الهوية يجمع بين الشعار والمونوغرام ولوحة الألوان والخطوط والقرطاسية تحت إشراف فني دقيق.',
        inspectCtaLabel: 'عرض المفهوم',
        coverImage: '/assets/merged/concept-brand.jpg',
        coverAlt: 'مفاهيم الهوية البصرية',
        highlights: ['الشعار والمونوغرام', 'القرطاسية والتغليف', 'دليل الألوان والخطوط'],
        deliverablesHeading: 'نطاق المفهوم والتفاصيل',
        deliverables: [
          'الشعار الرئيسي والختم الدائري والمونوغرام',
          'مجموعة القرطاسية والأكياس والتغليف الفاخر',
          'دليل الألوان والتدرج الطباعي المتناسق',
        ],
        galleryLabel: 'الهوية البصرية',
        gallery: [{ id: 'concept-b1', number: '01', src: '/assets/merged/concept-brand.jpg', title: 'مفاهيم الهوية البصرية' }],
      },
      {
        id: 'graphic-design-concept',
        index: '08',
        filterCategories: ['graphic-design'],
        title: 'مفاهيم التصميم الجرافيكي',
        category: 'التصميم الجرافيكي والمطبوعات',
        statusLabel: 'تصميم تجريبي',
        description:
          'ملصقات تحريرية بسيطة، بانرات ترويجية بلمسات ذهبية، وتكوينات طباعية أنيقة.',
        inspectCtaLabel: 'عرض المفهوم',
        coverImage: '/assets/merged/concept-graphic.jpg',
        coverAlt: 'مفاهيم التصميم الجرافيكي',
        highlights: ['ملصقات هندسية', 'تغليف ومطبوعات', 'بانرات عالية التباين'],
        deliverablesHeading: 'نطاق المفهوم والتفاصيل',
        deliverables: [
          'تصاميم ملصقات هندسية وعضوية',
          'تغليف فاخر ومطبوعات ورقية بطابع تحريري',
          'بانرات ترويجية عالية التباين والوضوح',
        ],
        galleryLabel: 'التصميم الجرافيكي',
        gallery: [{ id: 'concept-g1', number: '01', src: '/assets/merged/concept-graphic.jpg', title: 'مفاهيم التصميم الجرافيكي' }],
      },
      {
        id: 'social-media-concept',
        index: '09',
        filterCategories: ['social-media'],
        title: 'مفاهيم تصميم السوشيال ميديا',
        category: 'المحتوى الرقمي والحملات',
        statusLabel: 'مفهوم تصميم بمساعدة AI',
        description:
          'نظام بصري بمساعدة الذكاء الاصطناعي يشمل تنسيق شبكة إنستغرام وقوالب القصص وجدول المحتوى الشهري.',
        inspectCtaLabel: 'عرض المفهوم',
        coverImage: '/assets/merged/concept-social.jpg',
        coverAlt: 'مفاهيم تصميم السوشيال ميديا',
        highlights: ['تنسيق الشبكة والقصص', 'تقويم المحتوى الشهري', 'توحيد اللغة البصرية'],
        deliverablesHeading: 'نطاق المفهوم والتفاصيل',
        deliverables: [
          'تنسيق شبكة منشورات متناسقة وقوالب القصص',
          'هيكلة تقويم المحتوى الشهري',
          'توحيد اللغة البصرية والخطوط عبر المنصات',
        ],
        galleryLabel: 'تصميم السوشيال ميديا',
        gallery: [{ id: 'concept-s1', number: '01', src: '/assets/merged/concept-social.jpg', title: 'مفاهيم تصميم السوشيال ميديا' }],
      },
      {
        id: 'website-design-concept',
        index: '10',
        filterCategories: ['website-design'],
        title: 'مفاهيم تصميم المواقع',
        category: 'تطوير الويب وتجربة المستخدم',
        statusLabel: 'تصميم تجريبي',
        description:
          'استعراض واجهة موقع إلكتروني على سطح المكتب والهاتف مع التركيز على الوضوح والتباين وسهولة التصفح.',
        inspectCtaLabel: 'عرض المفهوم',
        coverImage: '/assets/merged/concept-website.jpg',
        coverAlt: 'مفاهيم تصميم المواقع',
        highlights: ['توافق المكتب والهاتف', 'تنظيم بصري واضح', 'تصفح مريح للعين'],
        deliverablesHeading: 'نطاق المفهوم والتفاصيل',
        deliverables: [
          'توافق دقيق بين شاشات سطح المكتب والهاتف',
          'تنظيم بصري واضح للأقسام وأزرار التفاعل',
          'تجربة تصفح سلسة ومريحة للعين',
        ],
        galleryLabel: 'تصميم المواقع',
        gallery: [{ id: 'concept-w1', number: '01', src: '/assets/merged/concept-website.jpg', title: 'مفاهيم تصميم المواقع' }],
      },
    ],
  },
};

function resolveLocalizedWork(data: MergedWorkLocalized): MergedWorkLocalized {
  return {
    ...data,
    projects: data.projects.map((project) => ({
      ...project,
      coverImage: withBase(project.coverImage),
      gallery: project.gallery.map((slide) => ({
        ...slide,
        src: withBase(slide.src),
      })),
    })),
  };
}

export const MERGED_WORK_DATA: Record<SiteLanguage, MergedWorkLocalized> = {
  ku: resolveLocalizedWork(RAW_MERGED_WORK_DATA.ku),
  en: resolveLocalizedWork(RAW_MERGED_WORK_DATA.en),
  ar: resolveLocalizedWork(RAW_MERGED_WORK_DATA.ar),
};
