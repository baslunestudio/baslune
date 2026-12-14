import { SiteLanguage } from './siteContent';
import { MergedPortfolioProject } from './mergedWorkData';
import { withBase } from '../utils/assetPath';

export type ProjectClassification = 'completed' | 'concept' | 'experimental';

export interface SkillCategoryItem {
  id: 'graphic-design' | 'social-media' | 'ui-ux-web' | 'tech-digital';
  index: string;
  title: string;
  items: string[];
}

export interface SkillsSectionCopy {
  kicker: string;
  title: string;
  subtitle: string;
  categories: SkillCategoryItem[];
}

export interface CaseStudyEnrichment {
  classification: ProjectClassification;
  classificationLabel: string;
  overviewHeading: string;
  overview: string;
  objectiveHeading: string;
  objective: string;
  roleHeading: string;
  roleAndContribution: string;
  approachHeading: string;
  designApproach: string;
  toolsHeading: string;
  technologiesAndTools: string[];
}

export const SKILLS_SECTION_COPY: Record<SiteLanguage, SkillsSectionCopy> = {
  ku: {
    kicker: 'لێهاتوویی تەکنیکی و دیزاین',
    title: 'شارەزایی و توانای جێبەجێکردن',
    subtitle:
      'ئەو بەشە کردارییانەی دیزاین و گەشەپێدان کە پڕۆژەکان لە بیرۆکەوە دەگەیەننە بەرهەمی کۆتایی.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'گرافیک و ناسنامەی بینراو',
        items: [
          'دیزاینی لۆگۆ، مۆنۆگرام و سیستەمی براند',
          'دیزاینی پۆستەر و پاکێجینگ',
          'ڕێکخستنی تایپۆگرافی و فۆنتی کوردی، عەرەبی و ئینگلیزی',
          'ئامادەکردنی فایلی چاپ و بڵاوکردنەوە',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'سۆشیال میدیا و ناوەڕۆکی بینراو',
        items: [
          'پۆست و ستۆریی کەمپەینەکان',
          'ڕێکخستنی گریدی فید و یەکخستنی ستایل',
          'گێڕانەوەی بینراو بۆ بەرهەم و براند',
          'هاوسەنگیی فۆرماتی مۆبایل لەسەر شاشە جیاوازەکان',
        ],
      },
      {
        id: 'ui-ux-web',
        index: '03',
        title: 'ڕووکار (UI/UX) و ئەندازیاریی فرۆنت-ئێند',
        items: [
          'نەخشەسازی ڕووکار و پێکهاتەی لاپەڕە (Wireframing)',
          'دیزاینی ڕێسپۆنسیڤ بۆ RTL و LTR بە سێ زمان',
          'گەشەپێدانی ڕووکار بە React و TypeScript و Tailwind CSS',
          'وردبینی لە کۆنتراست، دەستڕاگەیشتن و جووڵەی هێمن',
        ],
      },
      {
        id: 'tech-digital',
        index: '04',
        title: 'تێکەڵکردنی تەکنەلۆژیا و بڵاوکردنەوە',
        items: [
          'تێکەڵکردنی چاتبۆتی AI و ڕەوتی حجزکردن لەگەڵ واتسئەپ',
          'ڕێکخستنی پێکهاتەی داتا، گەڕان و فلتەرکردن',
          'پشکنینی گونجاوی لەسەر مۆبایل، تابلێت و دێسکتۆپ',
          'بڵاوکردنەوە لەسەر Vercel، GitHub Pages و Cloudflare',
        ],
      },
    ],
  },
  en: {
    kicker: 'Execution Craft',
    title: 'Skills & Technical Depth',
    subtitle:
      'The hands-on visual craft and frontend engineering practices used to take work from concept to live delivery.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'Brand & Print Craft',
        items: [
          'Logomarks, monograms, and visual identity systems',
          'Posters, stationery, and packaging layout',
          'Multilingual typography pairing (KU / AR / EN)',
          'Print-ready artwork and clean visual hierarchy',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'Social & Campaign Visuals',
        items: [
          'Promotional posts and story templates',
          'Cohesive 9-grid feed composition',
          'Campaign visual direction across industries',
          'Mobile-first visual readability',
        ],
      },
      {
        id: 'ui-ux-web',
        index: '03',
        title: 'UI/UX & Frontend Engineering',
        items: [
          'Page architecture, user flows, and component design',
          'Trilingual RTL / LTR responsive layouts',
          'React, TypeScript, and Tailwind CSS implementation',
          'Accessible contrast, spacing, and subtle motion polish',
        ],
      },
      {
        id: 'tech-digital',
        index: '04',
        title: 'Integration & Web Delivery',
        items: [
          'AI receptionist workflows and WhatsApp booking handoffs',
          'Structured catalog state, search, and filtering',
          'Cross-device testing across mobile, tablet, and desktop',
          'Production deployment on Vercel, GitHub Pages, and Cloudflare',
        ],
      },
    ],
  },
  ar: {
    kicker: 'مهارات التنفيذ',
    title: 'الخبرات والتخصصات العملية',
    subtitle:
      'المهارات التصميمية والهندسية الدقيقة المستخدمة لتحويل الأفكار من مرحلة التخطيط إلى التنفيذ الفعلي.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'الهوية البصرية والمطبوعات',
        items: [
          'تصميم الشعارات والمونوغرام وأنظمة الهوية',
          'تصميم الملصقات والقرطاسية والتغليف',
          'تنسيق الخطوط بين الكوردية والعربية والإنجليزية',
          'إعداد التصاميم الجاهزة للطباعة والنشر',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'السوشيال ميديا والحملات',
        items: [
          'تصميم المنشورات وقوالب القصص الترويجية',
          'تنسيق شبكة الحساب وتوحيد الطابع البصري',
          'التوجيه الفني لمحتوى الحملات الرقمية',
          'وضوح القراءة والتكوين على شاشات الهاتف',
        ],
      },
      {
        id: 'ui-ux-web',
        index: '03',
        title: 'واجهات الاستخدام وهندسة الويب',
        items: [
          'تخطيط الصفحات ومسارات المستخدم وبناء المكونات',
          'واجهات متجاوبة ثلاثية اللغات بدعم RTL وLTR',
          'برمجة الواجهات باستخدام React وTypeScript وTailwind CSS',
          'ضبط التباين وإمكانية الوصول والحركة المتزنة',
        ],
      },
      {
        id: 'tech-digital',
        index: '04',
        title: 'التكامل التقني والنشر',
        items: [
          'دمج مساعدات الاستقبال الذكية ومسارات الحجز عبر واتساب',
          'هيكلة بيانات الكتالوج والبحث والتصفية الفورية',
          'اختبار التوافق على الهاتف والتابلت وسطح المكتب',
          'النشر عبر Vercel وGitHub Pages وCloudflare',
        ],
      },
    ],
  },
};

export const CASE_STUDY_ENRICHMENTS: Record<
  SiteLanguage,
  Record<string, CaseStudyEnrichment>
> = {
  ku: {
    eloria: {
      classification: 'concept',
      classificationLabel: 'پڕۆژەی کۆنسێپت (Concept Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'ئەم کەیس ستەدییە جەخت دەکاتە سەر داڕشتنی فەزایەکی هێمن و لوکس بۆ فرۆشگایەکی چاودێری پێست، بە ڕیزبەندییەکی ڕوون بۆ نمایشکردنی فۆرمۆلاکان، تێپەڕبوون بە هەنگاوەکانی کڕین و گونجاوی لە نێوان زمانەکاندا.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'پێشکەشکردنی نموونەیەکی کرداری بۆ فرۆشگایەکی دیجیتاڵی چاودێریی پێست کە گەڕانی بەرهەمەکان، سەبەتەی کڕین، پڕۆسەی پارەدان، گۆڕینی زمان و پانێڵی کارگێڕی لە یەک پلاتفۆرمدا کۆبکاتەوە.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'هەموو قۆناغەکانی پڕۆژەکەم بە تەنیا جێبەجێ کردووە؛ لە داڕشتنی ناسنامەی کۆنسێپت و دیزاینی UI/UX تا نووسینی کۆدی فرۆنت-ئێند بە HTML/CSS/JS و بڵاوکردنەوەی دیمۆکە.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'پانتایی سپی و کۆنتراستی نەرمی فۆنتەکان لەگەڵ پێکهاتەیەکی ڕێسپۆنسیڤ و بەڕێوەبردنی کڕین و فرەزمانی لە فرۆنت-ئێنددا بە بێ قەرەباڵغیی بینراو.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Web UI/UX Design', 'HTML / CSS / JS', 'Multilingual Interface', 'Responsive Layout'],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو (Completed Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'پلاتفۆرمێکی ڕاستەوخۆ و بڵاوکراوە لەسەر GitHub Pages کە جەخت لە ڕێکخستنی گەڕانی موڵکەکان، دابەشکردنی زانیاریی تەلارسازی و کارکردنی خێرا لەسەر مۆبایل و دێسکتۆپ دەکاتەوە.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'دروستکردنی وێبسایتێکی ڕوون و خێرا بۆ ئەوەی کڕیارانی موڵک بتوانن وێنە و زانیاریی خانووبەرەکان بە سادەیی لەسەر مۆبایل و دێسکتۆپ بگەڕێنن.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'دیزاینکردنی تەواوی ڕووکار، نووسینی کۆدی فرۆنت-ئێند، ڕێکخستنی لیست و بەشەکانی موڵک و تاقیکردنەوەی گونجاوی لەسەر ئامێرە جیاوازەکان.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'تەرکیز لەسەر وێنەی تەلارسازی و ڕوونیی زانیاریی موڵک، بە کۆدێکی سادە و خێرا کە بە بێ بارگرانی لەسەر هەموو شاشەکان کاربکات.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Responsive Web Design', 'Custom UI Architecture', 'Frontend Web Development'],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو (Completed Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'کەتەلۆگ و سیستمێکی فرۆشگای ئۆنلاین کە کاڵاکانی جلوبەرگ، ئامێری تەکنەلۆژی، کەلوپەلی ماڵەوە و جوانکاری لە پێکهاتەیەکی یەکگرتوودا ڕێکدەخات لەگەڵ گەڕان، فلتەر و سەبەتەی کڕین.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'بونیادنانی ئەزموونێکی بازرگانی ئەلیکترۆنی سێ زمانی کە بەکارهێنەر بتوانێت بە خێرایی بەرهەمەکان فلتەر بکات، بگەڕێت و سەبەتەی کڕین بە ڕوونی بەڕێوەببات.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'داڕشتنی ئەندازیاریی UI/UX، گەشەپێدانی تەواوی فرۆنت-ئێند بە React و TypeScript، و دروستکردنی پشتگیری سێ زمانی (KU / AR / EN) بە RTL و LTR.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'دیزاینی پاک بۆ کارتی بەرهەمەکان لەگەڵ پێکهاتەی کۆدی مۆدیولار لە React و Tailwind CSS بۆ فلتەرکردنی خێرا و گۆڕینی دەستبەجێی ئاراستەی زمانەکان.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'RTL / LTR Localization'],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو (Completed Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'سیستمێکی نمایشکردنی خانووبەرە کە ١٠ تابلۆی تەلارسازی بۆ ڤێلا و شوقەکان بە پشتگیریی سێ زمانی (کوردی، عەرەبی، ئینگلیزی) و پێکهاتەیەکی مۆدێرن پێشکەش دەکات.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'خستنەڕووی پڕۆژە نیشتەجێبوون و ڤێلاکانی هەولێر لە فۆرماتێکی بینراوی ڕێکدا کە لە نێوان گالێری و زانیاریی موڵکەکاندا هاوسەنگی بپارێزێت.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'ئاراستەکردنی بینراو، دیزاینی ڕووکار، ڕێکخستنی گالێری ١٠ وێنەیی موڵکەکان و گەشەپێدانی پلاتفۆرمی وێب بە React و TypeScript.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'پێدانی پانتایی سەرەکی بە وێنەی تەلارسازی لەگەڵ پێکهاتەی React و Tailwind CSS کە خوێندنەوەی سێ زمانەکان لەسەر مۆبایل و دێسکتۆپ بە ڕێکوپێکی بپارێزێت.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'Trilingual UI System'],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو (Completed Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'کەیس ستەدییەکی تایبەت بە کلینیکی پزیشکی و جوانکاری لە هەولێر کە ئەزموونی پێشوازی، پێشانگای ئەنجامە کلینیکییەکان و حجزکردن لە یەک پلاتفۆرمی پارێزراودا یەکدەخات.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'ئاسانکردنی پەیوەندی نێوان نەخۆش و کلینیک لە ڕێگەی پیشاندانی ڕوونی ئەنجامەکان، پڕۆسەی ٤ هەنگاوی حجزکردن بە واتسئەپ و وەڵامدانەوەی بەردەوام بە سێ زمان.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'دیزاینی UI/UX، گەشەپێدانی پلاتفۆرمەکە بە React و TypeScript، بنیاتنانی ڕەوتی حجزکردن و پێشانگای پێش و پاش، و تێکەڵکردنی پێشوازیکاری زیرەکی AI.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'هەستێکی ئارام و پڕمتمانەی پزیشکی لەگەڵ دابەشکردنی حجزکردن بۆ ٤ هەنگاوی سادە لە React و گونجاندنی تەواوی RTL و LTR لەسەر Vercel.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['React', 'TypeScript', 'AI Receptionist Integration', 'Vercel Deployment'],
    },
    'baslune-specialty-coffee': {
      classification: 'concept',
      classificationLabel: 'پڕۆژەی کۆنسێپت (Concept Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'کۆنسێپتێکی تەواوی براندسازی و وێبسایت بۆ براندێکی قاوەی تایبەت کە ناسنامەی بینراو، پاکێجینگ و ڕووکاری وێب دەگرێتەوە.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'پیشاندانی چۆنیەتی یەکخستنی ناسنامەی براندی چاپکراو (کیسە، کوپ و مێنۆ) لەگەڵ ئەزموونی وێبسایتێکی هاوچەرخ لە یەک پڕۆژەی دیمۆدا.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'ئاراستەکردنی هونەری، دیزاینی لۆگۆ و مۆنۆگرام، دروستکردنی ١٠ تابلۆی پاکێجینگ و مێنۆ، و داڕشتنی ڕووکاری دیمۆی وێبسایتەکە.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'هاوسەنگیی نێوان ڕەنگە گەرمەکانی قاوە و عاجی لەگەڵ فۆنتی سێریفی ڕەسەن و گریدی ڕێکوپێکی بینراو لە تابلۆ چاپکراو و دیجیتاڵەکاندا.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Brand Identity System', 'Packaging Direction', 'Editorial Print Layout', 'Web Concept'],
    },
    'brand-identity-concept': {
      classification: 'concept',
      classificationLabel: 'پڕۆژەی کۆنسێپت (Concept Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'کۆمەڵە کۆنسێپتێکی یەکگرتوو بۆ لۆگۆ، مۆنۆگرام، ستەیشنەری و سیستەمی ناسنامەی بینراوی براندەکان.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'نیشاندانی ئەوەی چۆن یاساکانی ناسنامەی بینراو لە کارتی بازرگانی و مۆرەوە تا پاکێجینگ بە یەک هاوسەنگی کار دەکەن.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'دیزاینی مۆنۆگرام و مۆری بازنەیی، دیاریکردنی کۆدی ڕەنگ و فۆنت و ڕێکخستنی نموونەکانی چاپەمەنی.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'سادەیی ئەندازەیی، پاراستنی پانتایی دەوروبەری لۆگۆ و هاوسەنگیی تایپۆگرافی لە قەبارە جیاوازەکانی چاپ و شاشەدا.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Logo & Monogram Systems', 'Typography Guidelines', 'Print Stationery Direction'],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'دیزاینی تاقیکاری (Experimental Design)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'کۆمەڵێک تابلۆ و پۆستەری گرافیکی کە کار لەسەر پەیوەندی نێوان شێوەی ئەندازەیی، پانتایی سپی و تایپۆگرافی دەکەن.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'تاقیکردنەوەی ڕیزبەندی و کۆنتراستی تایپۆگرافی بۆ پۆستەر، پاکێجینگ و پێکهاتەی ڕیکلامیی هاوچەرخ.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'داڕشتنی بیرۆکەی بینراو، ڕێکخستنی پۆستەر و پاکێجینگ و تاقیکردنەوەی قەبارەی فۆنت و پێکهاتەکان.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'کۆنتراستی ڕوون، کەمکردنەوەی توخمی زیادە و پێدانی قورسایی بینراو بە فۆنت و ڕیزبەندیی پەڕە.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Poster Composition', 'Editorial Typography', 'Print & Packaging Visuals'],
    },
    'social-media-concept': {
      classification: 'concept',
      classificationLabel: 'پڕۆژەی کۆنسێپت (Concept Project)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'سیستەمی یەکگرتووی دیزاینی سۆشیال میدیا بۆ پۆست، ستۆری و ڕێکخستنی ناوەڕۆکی کەمپەینەکان.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'بونیادنانی تۆنێکی بینراوی یەکگرتوو بۆ فیدی ئینستاگرام و ستۆرییەکان تا پەیامی براند بە ڕوونی بگات.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'داڕشتنی سیستەمی گریدی ٩-خانەیی، دیزاینی قاڵبی ستۆری و ڕێکخستنی ناوەڕۆکی کەمپەینەکان.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'گرنگیدان بە خوێنراوەیی فۆنت لەسەر شاشەی مۆبایل و پێکهاتەی مۆدیولار بۆ ئەوەی پۆستەکان لە تەنیشت یەکدا هاوسەنگ دەربکەون.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Social Media Systems', 'Campaign Visual Direction', 'Grid Architecture'],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'دیزاینی تاقیکاری (Experimental Design)',
      overviewHeading: 'تێڕوانینی گشتی',
      overview:
        'دیزاینی تاقیکاری بۆ ڕووکاری وێبسایتی سەردەمیانە لەسەر دێسکتۆپ و مۆبایل بە گرنگیدان بە ئەزموونی بەکارهێنەر.',
      objectiveHeading: 'ئامانجی پڕۆژە',
      objective:
        'تاقیکردنەوەی پێکهاتەی خوێندنەوەی ئاسان، ڕیزبەندی زانیاری و گونجاوی ڕووکار لە نێوان شاشەی گەورە و مۆبایلدا.',
      roleHeading: 'ڕۆڵ و بەشداریم',
      roleAndContribution:
        'لێکۆڵینەوەی ڕووکار، دیزاینی گریدی ڕێسپۆنسیڤ و ڕێکخستنی پێکهاتەکان بۆ دێسکتۆپ و مۆبایل.',
      approachHeading: 'ڕێبازی دیزاین و گەشەپێدان',
      designApproach:
        'ڕووبەری هێمن و دوور لە ئاڵۆزی، کۆنتراستی خوێنراوە و کارلێکی ڕوون لە نێوان بەشەکانی پەڕەدا.',
      toolsHeading: 'تەکنەلۆژیا و ئامرازەکان',
      technologiesAndTools: ['Website UI Design', 'Responsive Grid Systems', 'Design Tokens'],
    },
  },
  en: {
    eloria: {
      classification: 'concept',
      classificationLabel: 'Concept Project',
      overviewHeading: 'Project Overview',
      overview:
        'This portfolio case study centers on translating understated luxury packaging cues into an editorial skincare storefront with clear multi-language navigation and simulated admin controls.',
      objectiveHeading: 'Objective',
      objective:
        'Demonstrate how an editorial skincare storefront can combine calm product discovery, cart and checkout interactions, multilingual switching, and a demo admin interface in one cohesive web experience.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Independently led the entire concept: defined the brand atmosphere, designed the UI/UX storefront, and built the interactive multilingual HTML/CSS/JS frontend and demo admin flow.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Paired generous whitespace and restrained typographic contrast with responsive client-side state for product browsing, cart updates, checkout simulation, and live deployment on Cloudflare.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Web UI/UX Design', 'HTML / CSS / JS', 'Multilingual Interface', 'Responsive Layout'],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      overviewHeading: 'Project Overview',
      overview:
        'Deployed live via GitHub Pages, this production residential showcase organizes property listings, architectural photography, and direct inquiry paths into a lightweight static web experience.',
      objectiveHeading: 'Objective',
      objective:
        'Give prospective residential buyers a fast, clutter-free way to browse listed properties and key specifications across both mobile and desktop screens.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Designed the custom UI layout, developed the responsive frontend codebase, organized property listing structures, and tested cross-device viewing.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Architectural layout clarity putting property photography first, backed by lightweight static HTML/CSS/JS structure hosted on GitHub Pages for instant page loads.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Responsive Web Design', 'Custom UI Architecture', 'Frontend Web Development'],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      overviewHeading: 'Project Overview',
      overview:
        'Organizing apparel, personal audio, homeware, and skincare into a unified digital catalog, this live deployment prioritizes predictable filtering, cart clarity, and instant directionality switching.',
      objectiveHeading: 'Objective',
      objective:
        'Deliver a unified trilingual e-commerce platform where shoppers can search, filter across categories, and manage a responsive cart seamlessly in Kurdish, Arabic, or English.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Owned the UI/UX architecture, engineered the React + TypeScript storefront frontend, structured the multi-category catalog, and implemented full RTL/LTR localization.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Combined restrained editorial product cards with modular React state and Tailwind CSS directional tokens so layout alignment switches cleanly between RTL and LTR.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'RTL / LTR Localization'],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      overviewHeading: 'Project Overview',
      overview:
        'Structured around a 10-plate architectural showcase spanning Erbil towers, villas, and interiors, this live React platform pairs trilingual navigation with calm property metadata.',
      objectiveHeading: 'Objective',
      objective:
        'Present residential towers, villas, and architectural interiors in an editorial web format that balances immersive imagery with structured trilingual property information.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Directed the visual gallery selection, designed the property showcase UI, and built the trilingual React + TypeScript web application deployed to Vercel.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Gave architectural photography primary visual breathing room while structuring responsive React components and consistent Kurdish, Arabic, and English typography.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'Trilingual UI System'],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      overviewHeading: 'Project Overview',
      overview:
        'Built for clinical clarity and patient confidence in Erbil, this live deployment connects reception storytelling, treatment comparisons, and guided appointment scheduling in one interface.',
      objectiveHeading: 'Objective',
      objective:
        'Help trilingual clinic visitors explore real treatment outcomes, ask reception questions at any hour, and complete appointment booking through a guided 4-step WhatsApp flow.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Designed the clinical UI/UX, built the React + TypeScript platform, implemented the 4-step booking flow and Before/After gallery, and integrated the AI receptionist chatbot.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Grounded calm hospitality aesthetics in modular React step-state logic, explicit RTL/LTR typography rules, and production hosting on Vercel.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['React', 'TypeScript', 'AI Receptionist Integration', 'Vercel Deployment'],
    },
    'baslune-specialty-coffee': {
      classification: 'concept',
      classificationLabel: 'Concept Project',
      overviewHeading: 'Project Overview',
      overview:
        'A complete specialty coffee brand identity and website concept uniting packaging, printed menus, spatial art direction, and a live interactive web demo.',
      objectiveHeading: 'Objective',
      objective:
        'Illustrate how physical specialty coffee brand touchpoints—bags, cups, menus, and cafe signage—translate cohesively into an interactive website concept.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Led the art direction, designed the wordmark and crescent monogram, produced 10 packaging/menu/interior plates, and designed the companion web concept.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Balanced warm espresso and ivory surfaces with restrained serif wordmarks and structured geometric grids carried across both print plates and web layout.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Brand Identity System', 'Packaging Direction', 'Editorial Print Layout', 'Web Concept'],
    },
    'brand-identity-concept': {
      classification: 'concept',
      classificationLabel: 'Concept Project',
      overviewHeading: 'Project Overview',
      overview:
        'A cohesive brand identity system exploration spanning logomarks, circular seals, color tokens, and tactile print stationery.',
      objectiveHeading: 'Objective',
      objective:
        'Show how disciplined visual identity guidelines maintain consistency from small-scale seals and business cards to packaging.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Crafted the monogram geometry, calibrated the brand color tokens, paired the typography hierarchy, and assembled the print stationery system.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Applied geometric restraint, balanced negative space, and clear sizing rules so marks remain legible across tactile print and digital screens.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Logo & Monogram Systems', 'Typography Guidelines', 'Print Stationery Direction'],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'Experimental Design',
      overviewHeading: 'Project Overview',
      overview:
        'An experimental study of editorial posters, typographic compositions, and print-first visual communication.',
      objectiveHeading: 'Objective',
      objective:
        'Test expressive scale contrast, foil-accent balance, and minimalist visual storytelling across print poster and packaging sleeve formats.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Developed the visual concepts, composed the poster and packaging layouts, and refined typographic proportions across each experimental frame.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Prioritized strong typographic hierarchy, intentional negative space, and clean ink-to-paper balance without unnecessary ornament.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Poster Composition', 'Editorial Typography', 'Print & Packaging Visuals'],
    },
    'social-media-concept': {
      classification: 'concept',
      classificationLabel: 'Concept Project',
      overviewHeading: 'Project Overview',
      overview:
        'A structured social media design system unifying feed grids, story templates, and visual campaign rhythm.',
      objectiveHeading: 'Objective',
      objective:
        'Establish repeatable brand consistency across mobile-first 9-grid feeds, vertical stories, and promotional campaign announcements.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Architected the 9-grid layout system, designed the story and campaign post templates, and structured the monthly content rhythm.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Focused on thumb-stop readability at mobile scale with modular grid templates that keep adjacent feed posts visually unified.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Social Media Systems', 'Campaign Visual Direction', 'Grid Architecture'],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'Experimental Design',
      overviewHeading: 'Project Overview',
      overview:
        'An experimental exploration of responsive desktop and mobile web UI architectures centered on editorial clarity.',
      objectiveHeading: 'Objective',
      objective:
        'Refine section pacing, readable web typography, and clear navigation hierarchy across desktop and mobile viewports without decorative clutter.',
      roleHeading: 'My Contribution',
      roleAndContribution:
        'Explored the interface layouts, defined the responsive desktop/mobile grid proportions, and structured the component hierarchy.',
      approachHeading: 'Design & Development Approach',
      designApproach:
        'Paired calm neutral surfaces and accessible contrast tokens with predictable spacing breakpoints from wide desktop down to single-column mobile.',
      toolsHeading: 'Technologies & Tools',
      technologiesAndTools: ['Website UI Design', 'Responsive Grid Systems', 'Design Tokens'],
    },
  },
  ar: {
    eloria: {
      classification: 'concept',
      classificationLabel: 'مشروع مفاهيمي (Concept Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'تركّز دراسة الحالة هذه على تحويل طابع التغليف الفاخر الهادئ إلى واجهة متجر تحريرية للعناية بالبشرة، مع إبراز إيقاع عرض المنتجات، وسلاسة التنقل متعدد اللغات، ونموذج لوحة إدارة تجريبية.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'تقديم نموذج عملي لمتجر عناية بالبشرة يجمع بين تصفح المنتجات، وسلة التسوق وإتمام الطلب، وتبديل اللغات، ولوحة إدارة تجريبية في تجربة واحدة.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'نفّذتُ المشروع كاملاً من بناء الهوية المفاهيمية وتصميم تجربة وواجهة المستخدم UI/UX حتى تطوير الواجهة الأمامية بـ HTML/CSS/JS ونشر النموذج.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'الاعتماد على مساحات بيضاء متوازنة وتباين طباعي هادئ مع منطق واجهة متجاوب يدير السلة والطلب وتعدد اللغات بسلاسة على Cloudflare.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Web UI/UX Design', 'HTML / CSS / JS', 'Multilingual Interface', 'Responsive Layout'],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل (Completed Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'منصة سكنية منشورة مباشرة عبر GitHub Pages تنظّم قوائم العقارات، والصور المعمارية، ومسارات الاستفسار المباشر ضمن تجربة ويب ثابتة خفيفة وسريعة على الهاتف وسطح المكتب.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'توفير تجربة تصفح منظمة وسريعة للباحثين عن العقارات تبرز الصور والمواصفات بوضوح عبر الهاتف وسطح المكتب.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'صمّمتُ واجهة المستخدم المخصصة، وطوّرتُ كود الواجهة الأمامية المتجاوب، ونظّمتُ عرض قوائم العقارات مع اختبار التوافق عبر الشاشات.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'بنية معمارية نظيفة تمنح الأولوية لصور العقارات، مدعومة بكود HTML/CSS/JS خفيف الوزن ومنشور عبر GitHub Pages لسرعة التحميل.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Responsive Web Design', 'Custom UI Architecture', 'Frontend Web Development'],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل (Completed Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'يجمع هذا المتجر المنشور فعلياً بين الأزياء، والصوتيات الشخصية، ومستلزمات المنزل، والعناية بالبشرة في كتالوج رقمي موحد يركّز على سرعة التصفية، ووضوح سلة التسوق، والتبديل الفوري لاتجاه اللغات الثلاث.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'بناء متجر إلكتروني ثلاثي اللغات يتيح للمستخدم البحث والتصفية حسب الفئة وإدارة سلة التسوق بسلاسة بالكوردية والعربية والإنجليزية.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'صمّمتُ بنية UI/UX، وبرمجتُ الواجهة كاملة بـ React وTypeScript، ونظّمتُ أقسام الكتالوج مع دعم متكامل لاتجاهي RTL وLTR.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'بطاقات منتجات تحريرية واضحة مبنية بمكونات React معيارية ورموز اتجاه Tailwind CSS لضمان انتقال سلس بين اللغات الثلاث.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'RTL / LTR Localization'],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل (Completed Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'منصة React منشورة ترتكز على معرض معماري من ١٠ لوحات تغطي أبراج أربيل والفلل والتصاميم الداخلية، مع تنقل ثلاثي اللغات وتنظيم هادئ لبيانات كل عقار.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'عرض المشاريع السكنية والفلل الفاخرة في قالب بصري معماري يوازن بين جودة التصوير ووضوح البيانات بثلاث لغات.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'تولّيتُ التوجيه البصري، وتصميم الواجهة، وتنسيق المعرض المعماري من ١٠ لوحات، وتطوير منصة React وTypeScript المنشورة على Vercel.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'منح التصوير المعماري مساحة العرض الأساسية مع مكونات React متجاوبة وتنسيق خطي متوازن بين الكوردية والعربية والإنجليزية.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['React', 'TypeScript', 'Tailwind CSS', 'Trilingual UI System'],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل (Completed Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'دراسة حالة لمنصة عيادة طبية وتجميلية في أربيل تربط بين تجربة الاستقبال الراقية، ومعرض مقارنة النتائج السريرية، ومسار حجز المواعيد الموجه في واجهة واحدة عالية الموثوقية.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'تسهيل تواصل المرضى بثلاث لغات عبر استعراض النتائج الواقعية للعيادة، وتوفير استقبال ذكي مستمر وحجز مواعيد من ٤ خطوات عبر واتساب.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'صمّمتُ واجهة وتجربة المستخدم، وطوّرتُ التطبيق بـ React وTypeScript، وبنيتُ مسار الحجز ومعرض قبل وبعد، وأدمجتُ مساعد الاستقبال الذكي.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'طابع طبي هادئ مدعوم بإدارة حالة واضحة لمسار الحجز ذي الخطوات الأربع، وتوافق كامل لاتجاهي RTL وLTR مع النشر عبر Vercel.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['React', 'TypeScript', 'AI Receptionist Integration', 'Vercel Deployment'],
    },
    'baslune-specialty-coffee': {
      classification: 'concept',
      classificationLabel: 'مشروع مفاهيمي (Concept Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'مفهوم متكامل لبناء علامة قهوة مختصة يشمل الهوية البصرية، والتغليف، والقوائم المطبوعة، وتجربة موقع ويب تفاعلي.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'إبراز تكامل الهوية البصرية للعلامة بين المطبوعات والتغليف المادي وتجربة الموقع الإلكتروني التفاعلي في مشروع عرض متكامل.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'تولّيتُ التوجيه الفني، وتصميم الشعار والمونوغرام، وإعداد ١٠ لوحات للتغليف والقوائم والفضاء الداخلي، وتصميم مفهوم الموقع.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'موازنة ألوان العاجي والقهوة الدافئة مع شعار سيريفي وشبكة هندسية منظمة تربط المطبوعات بواجهة الويب.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Brand Identity System', 'Packaging Direction', 'Editorial Print Layout', 'Web Concept'],
    },
    'brand-identity-concept': {
      classification: 'concept',
      classificationLabel: 'مشروع مفاهيمي (Concept Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'استكشاف متكامل لنظام الهوية البصرية يشمل الشعار والمونوغرام ولوحة الألوان والقرطاسية المطبوعة.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'توضيح كيفية تطبيق قواعد الهوية البصرية بثبات عبر البطاقات والأختام الدائرية والتغليف الفاخر.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'صمّمتُ المونوغرام والأختام، وضبطتُ لوحة الألوان وتدرج الخطوط، وأعددتُ تطبيقات القرطاسية المطبوعة.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'بساطة هندسية وتوازن في المساحات الفارغة يحافظ على وضوح الشعار في الطباعة الدقيقة والشاشات الرقمية.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Logo & Monogram Systems', 'Typography Guidelines', 'Print Stationery Direction'],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'تصميم تجريبي (Experimental Design)',
      overviewHeading: 'نظرة عامة',
      overview:
        'دراسة تجريبية للملصقات التحريرية والتكوينات الطباعية والتواصل البصري المعاصر.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'اختبار توازن الكتلة والفراغ والتباين الطباعي في تنسيقات الملصقات وتغليف المنتجات والبانرات.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'ابتكرتُ المفاهيم البصرية، وصمّمتُ الملصقات وأغلفة التغليف، وضبطتُ نسب الخطوط داخل كل تكوين.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'تدرج بصري واضح وتقليل العناصر الزائدة لإبراز القوة الطباعية وتوازن الصفحة.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Poster Composition', 'Editorial Typography', 'Print & Packaging Visuals'],
    },
    'social-media-concept': {
      classification: 'concept',
      classificationLabel: 'مشروع مفاهيمي (Concept Project)',
      overviewHeading: 'نظرة عامة',
      overview:
        'نظام تصميم متكامل لمنصات التواصل الاجتماعي يوحد شبكة المنشورات وقوالب القصص والحملات الترويجية.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'تحقيق اتساق بصري واضح للعلامة التجارية عبر شبكة إنستغرام من ٩ خانات وقوالب القصص والحملات.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'خطّطتُ شبكة المنشورات، وصمّمتُ قوالب القصص والحملات، ونظّمتُ إيقاع المحتوى الشهري.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'خطوط واضحة القراءة على الهاتف وتكوينات معيارية مترابطة تحافظ على انسجام الحساب عند التصفح.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Social Media Systems', 'Campaign Visual Direction', 'Grid Architecture'],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'تصميم تجريبي (Experimental Design)',
      overviewHeading: 'نظرة عامة',
      overview:
        'استكشاف تجريبي لواجهات المواقع الحديثة على سطح المكتب والهاتف مع التركيز على وضوح تجربة المستخدم.',
      objectiveHeading: 'هدف المشروع',
      objective:
        'تحسين إيقاع الأقسام وقراءة المحتوى وتسلسل التنقل بين شاشات سطح المكتب والهاتف دون تعقيد بصري.',
      roleHeading: 'دوري ومساهمتي',
      roleAndContribution:
        'درستُ تخطيط الواجهات، وصمّمتُ الشبكة المتجاوبة لسطح المكتب والهاتف، ورتّبتُ تسلسل المكونات.',
      approachHeading: 'نهج التصميم والتطوير',
      designApproach:
        'سطوح محايدة هادئة وتباين مقروء مع نقاط توقف واضحة تنقل المحتوى بسلاسة إلى عمود الهاتف.',
      toolsHeading: 'التقنيات والأدوات',
      technologiesAndTools: ['Website UI Design', 'Responsive Grid Systems', 'Design Tokens'],
    },
  },
};

export function getPrimaryAsMergedProject(
  projectId: 'eloria' | 'real-estate',
  language: SiteLanguage,
  realEstateCoverImage = withBase('/assets/merged/realestate-live.jpg')
): MergedPortfolioProject {
  const isEloria = projectId === 'eloria';
  const coverImage = isEloria
    ? withBase('/assets/aistudio/1796032925349_cafe2a72.jpg')
    : withBase(realEstateCoverImage);

  if (language === 'ku') {
    return isEloria
      ? {
          id: 'eloria',
          index: '01',
          filterCategories: ['website-design'],
          title: 'ÉLORIA PARIS',
          category: 'بازرگانیی ئەلیکترۆنیی لوکس · وێبسایتی چاودێریی پێست',
          statusLabel: 'پڕۆژەی کۆنسێپت · نموونە',
          description:
            'کۆنسێپتی وێبسایتێکی بازرگانیی ئەلیکترۆنیی لوکس بۆ چاودێریی پێست، کە گەڕان بەدوای بەرهەمەکان، سەبەتەی کڕین، پڕۆسەی پارەدان، پشتگیریی فرەزمان و پانێڵی بەڕێوەبردنی نموونەیی لەخۆدەگرێت.',
          disclaimer:
            'ÉLORIA PARIS پڕۆژەیەکی کۆنسێپتی خەیاڵییە کە تایبەت بۆ پۆرتفۆلیۆی BASLUNE دروست کراوە و فرۆشگایەکی ڕاستەقینەی چالاک نییە.',
          liveUrl: 'https://eloria-pari-s.baslunestudio.workers.dev/',
          liveCtaLabel: 'بینینی نموونە',
          inspectCtaLabel: 'پشکنینی کەیس ستەدی',
          coverImage,
          coverAlt: 'ÉLORIA PARIS — کۆنسێپتی فرۆشگای چاودێری پێست',
          highlights: [
            'گەڕانی بەرهەمەکان',
            'سەبەتەی کڕین و پارەدان',
            'پشتگیری فرەزمان',
            'پانێڵی بەڕێوەبردنی نموونەیی',
          ],
          deliverablesHeading: 'ناوەڕۆکی کۆنسێپت',
          deliverables: [
            'پەڕەی سەرەکی و کەتەلۆگی بەرهەمەکان',
            'ئەزموونی سەبەتەی کڕین و پارەدانی نموونەیی',
            'پشتگیری فرەزمان و ڕووکاری کارگێڕی',
          ],
          galleryLabel: 'پێشبینینی ڕووکار',
          gallery: [
            {
              id: 'eloria-01',
              number: '01',
              src: coverImage,
              title: 'ÉLORIA PARIS — ڕووکاری فرۆشگای لوکس',
              caption: 'دیزاینی کۆنسێپت بۆ ناساندنی بەرهەمە چاودێری پێستەکان.',
            },
          ],
        }
      : {
          id: 'real-estate',
          index: '02',
          filterCategories: ['website-design'],
          title: 'Real Estate',
          category: 'وێبسایتی خانووبەرە · پلاتفۆرمی موڵک',
          statusLabel: 'پڕۆژەی تەواوکراو',
          description:
            'وێبسایتێکی سەردەمیانەی خانووبەرە کە بە دیزاینی تایبەت و پەرەپێدانی ورد دروست کراوە بۆ پیشاندانی موڵکەکان بە ڕێکوپێکی و ئەزموونێکی خێرا لەسەر هەموو ئامێرەکان.',
          liveUrl: 'https://baslunestudio.github.io/baslunereal/',
          liveCtaLabel: 'بینینی پڕۆژە',
          inspectCtaLabel: 'پشکنینی کەیس ستەدی',
          coverImage,
          coverAlt: 'BASLUNE Real Estate — وێبسایتی خانووبەرە',
          highlights: [
            'دیزاینی تایبەت',
            'پیشاندانی موڵکەکان',
            'گەڕانی ئاسان',
            'گونجاو لەسەر ئامێرەکان',
          ],
          deliverablesHeading: 'بەشە جێبەجێکراوەکان',
          deliverables: [
            'دیزاینی تایبەتی ڕووکار (UI Design)',
            'پیشاندانی ڕێکخراوی موڵکەکان',
            'گەڕانی ئاسان و گونجاوی لەسەر مۆبایل و دێسکتۆپ',
          ],
          galleryLabel: 'پێشبینینی وێبسایت',
          gallery: [
            {
              id: 'real-estate-01',
              number: '01',
              src: coverImage,
              title: 'BASLUNE Real Estate — ڕووکاری وێبسایتی خانووبەرە',
              caption: 'پلاتفۆرمی وەڵامدەرەوە بۆ پیشاندانی موڵکەکان.',
            },
          ],
        };
  }

  if (language === 'ar') {
    return isEloria
      ? {
          id: 'eloria',
          index: '01',
          filterCategories: ['website-design'],
          title: 'ÉLORIA PARIS',
          category: 'متجر إلكتروني فاخر · موقع العناية بالبشرة',
          statusLabel: 'مشروع مفاهيمي · نموذج عرض',
          description:
            'نموذج لموقع تجارة إلكترونية فاخر للعناية بالبشرة يضم تصفح المنتجات، سلة التسوق، إتمام الطلب، دعم تعدد اللغات، ولوحة تحكم تجريبية للإدارة.',
          disclaimer:
            'ÉLORIA PARIS هو مشروع مفهومي خيالي أُنشئ لمعرض أعمال BASLUNE، وليس متجراً إلكترونياً حقيقياً قيد التشغيل.',
          liveUrl: 'https://eloria-pari-s.baslunestudio.workers.dev/',
          liveCtaLabel: 'عرض النموذج',
          inspectCtaLabel: 'تفاصيل المشروع',
          coverImage,
          coverAlt: 'ÉLORIA PARIS — نموذج متجر العناية بالبشرة',
          highlights: [
            'تصفح المنتجات',
            'سلة التسوق وإتمام الطلب',
            'دعم متعدد اللغات',
            'لوحة إدارة تجريبية',
          ],
          deliverablesHeading: 'مكونات النموذج',
          deliverables: [
            'واجهة تصفح المنتجات والعرض الفاخر',
            'تجربة سلة التسوق وإتمام الطلب التجريبية',
            'دعم متعدد اللغات ولوحة تحكم نموذجية',
          ],
          galleryLabel: 'معاينة الواجهة',
          gallery: [
            {
              id: 'eloria-01',
              number: '01',
              src: coverImage,
              title: 'ÉLORIA PARIS — واجهة المتجر الرقمي الفاخر',
              caption: 'نموذج عرض مفاهيمي لعلامة عناية بالبشرة.',
            },
          ],
        }
      : {
          id: 'real-estate',
          index: '02',
          filterCategories: ['website-design'],
          title: 'Real Estate',
          category: 'موقع عقارات · منصة عقارية',
          statusLabel: 'مشروع مكتمل',
          description:
            'موقع عقارات حديث صُمّم وطُوّر بعناية هندسية لعرض العقارات بوضوح وأناقة، مع تجربة تصفح سلسة وأداء سريع ومتجاوب عبر جميع الأجهزة.',
          liveUrl: 'https://baslunestudio.github.io/baslunereal/',
          liveCtaLabel: 'عرض المشروع',
          inspectCtaLabel: 'تفاصيل المشروع',
          coverImage,
          coverAlt: 'BASLUNE Real Estate — موقع العقارات',
          highlights: [
            'تصميم واجهات مخصص',
            'عرض العقارات',
            'تصفح سلس ومنظم',
            'تجربة متجاوبة',
          ],
          deliverablesHeading: 'المخرجات المنفذة',
          deliverables: [
            'تصميم واجهات مخصص',
            'عرض منظم لقوائم العقارات',
            'تجربة تصفح متجاوبة وسريعة',
          ],
          galleryLabel: 'معاينة المشروع',
          gallery: [
            {
              id: 'real-estate-01',
              number: '01',
              src: coverImage,
              title: 'BASLUNE Real Estate — واجهة منصة العقارات',
              caption: 'تصميم وتطوير موقع عقارات احترافي.',
            },
          ],
        };
  }

  return isEloria
    ? {
        id: 'eloria',
        index: '01',
        filterCategories: ['website-design'],
        title: 'ÉLORIA PARIS',
        category: 'Luxury E-commerce · Skincare Website',
        statusLabel: 'Concept Project · Demo',
        description:
          'A luxury skincare e-commerce website concept featuring product browsing, shopping cart, checkout, multilingual support, and a demo admin dashboard.',
        disclaimer:
          'ÉLORIA PARIS is a fictional concept project created for the BASLUNE portfolio and is not a live operating store.',
        liveUrl: 'https://eloria-pari-s.baslunestudio.workers.dev/',
        liveCtaLabel: 'View Demo',
        inspectCtaLabel: 'View Case Study',
        coverImage,
        coverAlt: 'ÉLORIA PARIS — Luxury Skincare Digital Flagship Concept',
        highlights: [
          'Product Browsing',
          'Cart & Checkout',
          'Multilingual Support',
          'Demo Admin Dashboard',
        ],
        deliverablesHeading: 'Concept Scope',
        deliverables: [
          'Editorial storefront & product browsing',
          'Shopping cart & checkout interface flow',
          'Multilingual switching & demo admin view',
        ],
        galleryLabel: 'Concept Preview',
        gallery: [
          {
            id: 'eloria-01',
            number: '01',
            src: coverImage,
            title: 'ÉLORIA PARIS — Luxury Skincare Flagship Concept',
            caption: 'Restrained digital storefront concept built for the BASLUNE portfolio.',
          },
        ],
      }
    : {
        id: 'real-estate',
        index: '02',
        filterCategories: ['website-design'],
        title: 'Real Estate',
        category: 'Real Estate Website · Property Platform',
        statusLabel: 'Completed Project',
        description:
          'A modern real estate website designed and developed with architectural clarity, curated property showcasing, intuitive navigation, and responsive performance across devices.',
        liveUrl: 'https://baslunestudio.github.io/baslunereal/',
        liveCtaLabel: 'View Project',
        inspectCtaLabel: 'View Case Study',
        coverImage,
        coverAlt: 'Real Estate Website Design & Development',
        highlights: [
          'Custom UI Design',
          'Property Showcase',
          'Intuitive Navigation',
          'Responsive Experience',
        ],
        deliverablesHeading: 'Completed Deliverables',
        deliverables: [
          'Custom UI design tailored for residential properties',
          'Curated property listings & clear navigation',
          'Responsive desktop and mobile layout performance',
        ],
        galleryLabel: 'Project Preview',
        gallery: [
          {
            id: 'real-estate-01',
            number: '01',
            src: coverImage,
            title: 'Real Estate — Live Responsive Property Platform',
            caption: 'Production-ready real estate showcase website.',
          },
        ],
      };
}

export const PORTFOLIO_SECTION_HEADERS: Record<
  SiteLanguage,
  {
    graphicTitle: string;
    graphicSubtitle: string;
    socialTitle: string;
    socialSubtitle: string;
    exploreAllGraphic: string;
    exploreAllSocial: string;
    beforeAfterToggleShow: string;
    beforeAfterToggleHide: string;
  }
> = {
  ku: {
    graphicTitle: 'پۆرتفۆلیۆی دیزاینی گرافیک — ٥٠ دیزاین',
    graphicSubtitle:
      '٥٠ کۆنسێپت و نموونەی پۆرتفۆلیۆی دیزاینی گرافیکی جیاواز لە بواری ناسنامەی براند، چاپەمەنی، پاکێجینگ و هێمای بینراو بە لۆگۆی فەرمیی BASLUNE.',
    socialTitle: 'پۆرتفۆلیۆی دیزاینی سۆشیال میدیا — ٥٠ دیزاین',
    socialSubtitle:
      '٥٠ کۆنسێپت و نموونەی دیزاینی سۆشیال میدیا و کەمپەینی بانگەشەیی بۆ بوارە جیاوازەکان بە ناسنامەی ڕەسەنی BASLUNE.',
    exploreAllGraphic: 'کردنەوەی هەموو ٥٠ دیزاینی گرافیک',
    exploreAllSocial: 'کردنەوەی هەموو ٥٠ دیزاینی سۆشیال میدیا',
    beforeAfterToggleShow: 'بینینی بەراوردی پێش و پاش',
    beforeAfterToggleHide: 'داخستنی پێش و پاش',
  },
  en: {
    graphicTitle: 'Graphic Design Portfolio — 50 Designs',
    graphicSubtitle:
      '50 unique studio graphic design concepts spanning brand identity, print layouts, packaging, signage, and merchandise anchored by the official BASLUNE logo.',
    socialTitle: 'Social Media Design Portfolio — 50 Designs',
    socialSubtitle:
      '50 distinct studio social media design concepts spanning launches, dining, tech, lifestyle, and editorial stories featuring the official BASLUNE mark.',
    exploreAllGraphic: 'Explore All 50 Graphic Designs',
    exploreAllSocial: 'Explore All 50 Social Media Designs',
    beforeAfterToggleShow: 'View Before & After Comparison',
    beforeAfterToggleHide: 'Hide Before & After',
  },
  ar: {
    graphicTitle: 'معرض التصميم الجرافيكي — ٥٠ تصميماً',
    graphicSubtitle:
      '٥٠ مفهوماً وعملاً جرافيكياً متنوعاً من أعمال الاستوديو في الهوية التجارية والمطبوعات والتغليف واللافتات باستخدام شعار BASLUNE الرسمي.',
    socialTitle: 'معرض تصميم السوشيال ميديا — ٥٠ تصميماً',
    socialSubtitle:
      '٥٠ مفهوماً وتصميماً متنوعاً لمنصات التواصل الاجتماعي والحملات الترويجية من أعمال الاستوديو مع الحفاظ على شعار BASLUNE الأصلي.',
    exploreAllGraphic: 'استعراض الـ ٥٠ تصميماً جرافيكياً',
    exploreAllSocial: 'استعراض الـ ٥٠ تصميماً للسوشيال ميديا',
    beforeAfterToggleShow: 'عرض مقارنة قبل وبعد',
    beforeAfterToggleHide: 'إخفاء مقارنة قبل وبعد',
  },
};

export const CONTACT_UPGRADE_COPY: Record<
  SiteLanguage,
  {
    heading: string;
    subtitle: string;
  }
> = {
  ku: {
    heading: 'با پێکەوە کار بکەین',
    subtitle:
      'بۆ پڕۆژەی دیزاین و گەشەپێدانی وێب، هاوبەشیی تەکنیکی لەگەڵ کۆمپانیاکان، یان دەرفەتی کارکردن، لە ڕێگەی کەناڵە فەرمییەکانەوە پەیوەندی بکە.',
  },
  en: {
    heading: "Let's Work Together",
    subtitle:
      'For company collaborations, brand design, web engineering inquiries, or project discussions, reach out directly through any verified channel below.',
  },
  ar: {
    heading: 'لنعمل معاً',
    subtitle:
      'للتعاون مع الشركات أو مشاريع التصميم وتطوير الويب أو فرص العمل، يمكنكم التواصل مباشرة عبر القنوات الرسمية أدناه.',
  },
};
