import { SiteLanguage } from './siteContent';
import { MergedPortfolioProject } from './mergedWorkData';
import { withBase } from '../utils/assetPath';

export type ProjectClassification =
  | 'completed'
  | 'concept'
  | 'ai-assisted'
  | 'experimental';

export interface SkillCategoryItem {
  id:
    | 'graphic-design'
    | 'social-media'
    | 'ui-ux'
    | 'web-dev'
    | 'ai-automation';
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
  objectiveHeading: string;
  objective: string;
  creativeDirectionHeading: string;
  creativeDirection: string;
  workflowHeading: string;
  workflow: string;
  implementationHeading: string;
  implementation: string;
  finalResultHeading: string;
  finalResult: string;
  toolsHeading: string;
  technologiesAndTools: string[];
}

export interface OpportunitiesCopy {
  kicker: string;
  title: string;
  subtitle: string;
  items: {
    id: 'full-time' | 'freelance' | 'collaboration';
    index: string;
    title: string;
    detail: string;
  }[];
  contactCta: string;
}

export const SKILLS_SECTION_COPY: Record<SiteLanguage, SkillsSectionCopy> = {
  ku: {
    kicker: 'شارەزایی و توانای کارکردن',
    title: 'لێهاتوویی تەکنیکی و دیزاین',
    subtitle:
      'ئەو بوارە کردارییانەی دیزاین و گەشەپێدان کە پڕۆژەکان لە بیرۆکە و ئاڕاستەکردنی هونەرییەوە دەگەیەننە بەرهەمی تاقیکراوە.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'دیزاینی گرافیک و ناسنامەی بینراو',
        items: [
          'ئاڕاستەکردنی لۆگۆ، مۆنۆگرام و سیستەمی ڕەنگی براند',
          'ڕێکخستنی پۆستەر، چاپەمەنی و پاکێجینگ',
          'هاوسەنگیی تایپۆگرافیی کوردی، عەرەبی و ئینگلیزی',
          'ئامادەکردنی بۆردی ناسنامەی براند و ڕیزبەندیی بینراو',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'دیزاینی سۆشیال میدیا',
        items: [
          'پۆستی بانگەشەیی، ستۆری و کارۆسێلی چەند سلایدی',
          'ڕێکخستنی گریدی ٩-خانەیی فید و یەکخستنی ستایل',
          'ئاڕاستەکردنی بینراوی کەمپەین بۆ کلینیک، فاشن، تەکنەلۆژیا و خواردن',
          'وردبینی لە خوێنراوەیی فۆنت و کۆنتراست لەسەر شاشەی مۆبایل',
        ],
      },
      {
        id: 'ui-ux',
        index: '03',
        title: 'دیزاینی UI/UX',
        items: [
          'نەخشەسازی پێکهاتەی لاپەڕە (Wireframing) و ڕێڕەوی بەکارهێنەر',
          'ڕووکاری ڕێسپۆنسیڤ بۆ دێسکتۆپ، تابلێت و مۆبایل',
          'داڕشتنی سیستەمی سێ زمانی بە RTL و LTR (کوردی، عەرەبی، ئینگلیزی)',
          'ڕێکخستنی سپەیسینگ، کۆنتراست و دەستڕاگەیشتنی بینراو',
        ],
      },
      {
        id: 'web-dev',
        index: '04',
        title: 'گەشەپێدانی وێب',
        items: [
          'جێبەجێکردنی فرۆنت-ئێند بە React، TypeScript و Tailwind CSS',
          'HTML، CSS و JavaScriptـی ڕێک و پێکهاتەیی',
          'دروستکردنی فلتەرکردن، گەڕان، سەبەتەی کڕین و فۆرمی چەند هەنگاوی',
          'پشکنینی گونجاوی و بڵاوکردنەوە لەسەر Vercel، GitHub Pages و Cloudflare',
        ],
      },
      {
        id: 'ai-automation',
        index: '05',
        title: 'گەشەپێدان و ئۆتۆمەیشن بە یارمەتیی AI',
        items: [
          'بەرهەمهێنان و پەرەپێدانی کۆنسێپتی بینراو بە ڕەوتی AI-Assisted',
          'داڕشتنی پڕۆمپت و دووبارە ڕێکخستنەوەی دیزاین و پڕۆتۆتایپی خێرا',
          'تێکەڵکردنی چاتبۆتی پێشوازیی AI و ڕێڕەوی حجزکردنی واتسئەپ',
          'تاقیکردنەوەی گشتی، دۆزینەوەی هەڵە و چاککردنەوەی بەردەوامی کۆد',
        ],
      },
    ],
  },
  en: {
    kicker: 'Capabilities',
    title: 'Skills & Technical Depth',
    subtitle:
      'Practical visual craft, UI/UX planning, and AI-assisted frontend execution used to move projects from direction to tested delivery.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'Graphic Design & Visual Identity',
        items: [
          'Visual identity direction, monogram pairing, and color systems',
          'Editorial poster, print composition, and packaging layouts',
          'Trilingual typography pairing (Sorani Kurdish, Arabic, English)',
          'Brand presentation boards, grids, and visual hierarchy',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'Social Media Design',
        items: [
          'Campaign posts, vertical stories, and multi-slide carousels',
          'Cohesive 9-grid feed composition and tone consistency',
          'Industry-specific creative direction for retail, clinics, dining, and tech',
          'Mobile-first typography scale and contrast balance',
        ],
      },
      {
        id: 'ui-ux',
        index: '03',
        title: 'UI/UX Design',
        items: [
          'Page architecture, wireframing, and user journey structuring',
          'Responsive interface layouts across desktop, tablet, and mobile',
          'Trilingual RTL / LTR directional systems (Kurdish, Arabic, English)',
          'Accessible contrast ratios, spacing rhythm, and clean interaction states',
        ],
      },
      {
        id: 'web-dev',
        index: '04',
        title: 'Web Development',
        items: [
          'Frontend development with React, TypeScript, and Tailwind CSS',
          'Structured HTML, CSS, and JavaScript web builds',
          'Interactive filtering, search, cart state, and multi-step forms',
          'Cross-browser testing and deployment on Vercel, GitHub Pages, and Cloudflare',
        ],
      },
      {
        id: 'ai-automation',
        index: '05',
        title: 'AI-Assisted Development & Automation',
        items: [
          'AI-assisted visual concept generation, curation, and art direction',
          'Prompt engineering, layout iteration, and rapid UI prototyping',
          'AI receptionist chatbot integration and WhatsApp booking handoffs',
          'End-to-end QA testing, bug fixing, and iterative code refinement',
        ],
      },
    ],
  },
  ar: {
    kicker: 'المهارات والتخصصات',
    title: 'الخبرات والقدرات العملية',
    subtitle:
      'مهارات التصميم الجرافيكي وتجربة المستخدم والتطوير بمساعدة الذكاء الاصطناعي لنقل المشاريع من التوجيه الإبداعي إلى الإطلاق المختبر.',
    categories: [
      {
        id: 'graphic-design',
        index: '01',
        title: 'التصميم الجرافيكي والهوية البصرية',
        items: [
          'التوجيه البصري للهوية وتنسيق المونوغرام وأنظمة الألوان',
          'تكوين الملصقات التحريرية والمطبوعات والتغليف',
          'تنسيق الخطوط ثلاثية اللغات (الكوردية والعربية والإنجليزية)',
          'إعداد لوحات عرض العلامة والتوازن الطباعي',
        ],
      },
      {
        id: 'social-media',
        index: '02',
        title: 'تصميم السوشيال ميديا',
        items: [
          'منشورات الحملات وقوالب القصص والكاروسيل متعدد الشرائح',
          'تخطيط شبكة الحساب (9-Grid) وتوحيد الهوية البصرية',
          'التوجيه الفني لمحتوى التجزئة والعيادات والضيافة والتقنية',
          'ضبط وضوح القراءة والتباين على شاشات الهواتف',
        ],
      },
      {
        id: 'ui-ux',
        index: '03',
        title: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
        items: [
          'هيكلة الصفحات وتخطيط التدفقات ومسارات المستخدم',
          'واجهات متجاوبة عبر سطح المكتب والتابلت والهاتف',
          'أنظمة تخطيط ثلاثية اللغات بدعم RTL وLTR',
          'معايير التباين وإيقاع المسافات وحالات التفاعل الواضحة',
        ],
      },
      {
        id: 'web-dev',
        index: '04',
        title: 'تطوير الويب',
        items: [
          'تطوير الواجهات باستخدام React وTypeScript وTailwind CSS',
          'بناء صفحات الويب باستخدام HTML وCSS وJavaScript',
          'برمجة البحث والتصفية الفورية وسلة التسوق والنماذج متعددة الخطوات',
          'اختبار التوافق والنشر عبر Vercel وGitHub Pages وCloudflare',
        ],
      },
      {
        id: 'ai-automation',
        index: '05',
        title: 'التطوير والأتمتة بمساعدة الذكاء الاصطناعي',
        items: [
          'توليد وتوجيه المفاهيم البصرية عبر مسارات عمل مدعومة بالذكاء الاصطناعي',
          'صياغة التوجيهات والنماذج الأولية السريعة والمراجعة البصرية',
          'دمج مساعد الاستقبال الذكي وأتمتة مسار الحجز عبر واتساب',
          'الاختبار الشامل واكتشاف الأخطاء والتحسين البرمجي المستمر',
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
      classificationLabel: 'پڕۆژەی کۆنسێپت · Concept Project',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'پێشکەشکردنی نموونەیەکی کرداری بۆ فرۆشگایەکی دیجیتاڵی چاودێریی پێست کە گەڕانی بەرهەمەکان، سەبەتەی کڕین، پڕۆسەی پارەدان، گۆڕینی زمان و پانێڵی کارگێڕی لە یەک پلاتفۆرمدا کۆبکاتەوە.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'پەیرەوکردنی فەزایەکی هێمن بە پانتایی سپیی زۆر، تۆنی گەرمی عاجی و کۆنتراستی نەرمی فۆنتەکان، بە جۆرێک کە بەرهەمەکان لەپێشەوەی ڕووکارەکە بن و بڕیارە بینراوەکان دووربن لە قەرەباڵغی.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'بەکارهێنانی ڕەوتی AI-Assisted بۆ خێراکردنی پڕۆتۆتایپی پێکهاتەی ڕووکار و ڕێکخستنی دەقە فرەزمانەکان، لەگەڵ نووسینی پێکهاتەی وێب بە HTML، CSS و JavaScript.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'بونیادنانی ڕووکاری فرۆنت-ئێند بۆ گەڕان بەدوای کاڵاکان، سەبەتەی کڕینی دینامیکی و پەڕەی نموونەیی کارگێڕی، پاشان تاقیکردنەوە و باشترکردنی خێرایی و گونجاویی مۆبایل پێش بڵاوکردنەوە.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'دیمۆیەکی کارای کۆنسێپت لەسەر Cloudflare Workers کە ئەزموونێکی تەواوی بازرگانی ئەلیکترۆنی بە فرەزمانی و ڕووکاری کارگێڕی نیشان دەدات (فرۆشگای بازرگانیی ڕاستەقینە نییە).',
      toolsHeading: 'تەکنەلۆژیا و ڕەوتی کار',
      technologiesAndTools: [
        'UI/UX Direction',
        'HTML / CSS / JavaScript',
        'AI-Assisted Prototyping',
        'Cloudflare Workers',
      ],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو · Completed Project',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'دروستکردنی وێبسایتێکی سووک، ڕوون و خێرا بۆ پیشاندانی موڵکەکان بە جۆرێک کە سەردانیکەران بتوانن بە ئاسانی وێنە و زانیاریی خانووبەرەکان لەسەر مۆبایل و دێسکتۆپ ببینن.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'تەرکیزکردنە سەر وێنە تەلارسازییەکان و ڕێکخستنی تایبەتمەندییەکانی موڵک لە قاڵبێکی ڕوون و بێ ئاڵۆزیدا، بە دابەشکردنێکی هاوسەنگی بەشەکان بۆ خوێندنەوەی خێرا.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'تێکەڵکردنی بڕیارەکانی دیزاین و نەخشەسازیی تایبەت لەگەڵ ڕەوتی گەشەپێدانی AI-Assisted بۆ نووسین و ڕێکخستنی کۆدی سێمانتیکی HTML/CSS/JS.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'داڕشتنی گریدی ڕێسپۆنسیڤ، پشکنینی وێنەکان و لێکدانەوەی گونجاویی ڕووکار لەسەر قەبارەی شاشە جیاوازەکان و چاککردنی وردەکارییەکانی ناڤیگەیشن.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'وێبسایتێکی تەواوکراو و چالاک کە لەسەر GitHub Pages بڵاوکراوەتەوە و موڵکەکان بە شێوەیەکی خێرا و گونجاو لەسەر هەموو ئامێرەکان پێشکەش دەکات.',
      toolsHeading: 'تەکنەلۆژیا و ڕەوتی کار',
      technologiesAndTools: [
        'Responsive Web Design',
        'HTML / CSS / JavaScript',
        'AI-Assisted Workflow',
        'GitHub Pages',
      ],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو · Completed Project',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'بونیادنانی پلاتفۆرمێکی بازرگانی ئەلیکترۆنی سێ زمانی کە کڕیار بتوانێت لە یەک کاتدا بە کوردی، عەرەبی یان ئینگلیزی بەرهەمەکان فلتەر بکات، بگەڕێت و سەبەتە بەکاربهێنێت.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'دیزاینکردنی کارتی بەرهەمەکان بە ستایلێکی هێمن و پاک لە پۆلەکانی جلوبەرگ، تەکنەلۆژیا، ناوماڵ و چاودێری پێست، بە هاوتایی تەواو لە نێوان ئاراستەی RTL و LTR.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'پەرەپێدان بە React، TypeScript و Tailwind CSS بە هاوکاریی ڕەوتی AI-Assisted بۆ ڕێکخستنی پێکهاتەی مۆدیولار، کۆدکردنی فلتەرەکان و هاوئاهەنگیکردنی تەرجومەی سێ زمانەکان.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'پشکنینی گۆڕینی دەستبەجێی زمان و ئاراستەی پەڕە، ڕێکخستنی حاڵەتی سەبەتەی کڕین و تاقیکردنەوەی گەڕانی فەوری لەسەر شاشەی مۆبایل و دێسکتۆپ.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'فرۆشگایەکی وێبی کارا و بڵاوکراوە لەسەر Vercel کە بە سێ زمان کاردەکات و پرۆسەی گەڕان و هەڵبژاردنی بەرهەمەکان بە خێرایی جێبەجێ دەکات.',
      toolsHeading: 'تەکنەلۆژیا و ڕەوتی کار',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'RTL / LTR Localization',
        'AI-Assisted Coding & QA',
        'Vercel',
      ],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو · Completed Project',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'خستنەڕووی پڕۆژە نیشتەجێبوون، تاوەر و ڤێلاکان لە فۆرماتێکی تەلارسازیی ڕێکدا کە لە نێوان گالێریی بینراو و زانیاریی موڵکەکاندا بە سێ زمان هاوسەنگی بپارێزێت.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'دانانی وێنە تەلارسازییەکان وەک توخمی سەرەکیی بینراو و پاراستنی ڕیزبەندییەکی هێمن بۆ تایبەتمەندییەکانی موڵک، بە جۆرێک کە فۆنتی کوردی و عەرەبی و ئینگلیزی تێکەڵنەبن.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'بەکارهێنانی React و TypeScript و Tailwind CSS لەگەڵ ڕەوتی AI-Assisted بۆ ڕێکخستنی داتای ١٠ تابلۆی تەلارسازی و گونجاندنی پێکهاتەی کارگێڕی و فرەزمانی.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'دروستکردنی گالێری پڕۆژە، تاقیکردنەوەی خێرایی باربوونی وێنەکان و پشکنینی لەدەستنەدانی ڕێکخستنی گرید لە نێوان مۆبایل و شاشەی گەورەدا.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'پلاتفۆرمێکی وێبی چالاک و بڵاوکراوە لەسەر Vercel کە بە سێ زمان پۆرتفۆلیۆیەکی تەلارسازیی تەواو بۆ خانووبەرە نمایش دەکات.',
      toolsHeading: 'تەکنەلۆژیا و ڕەوتی کار',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'Trilingual RTL / LTR UI',
        'AI-Assisted Workflow',
        'Vercel',
      ],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'پڕۆژەی تەواوکراو · Completed Project',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'ئاسانکردنی پەیوەندی نێوان نەخۆش و کلینیک لە ڕێگەی پیشاندانی ڕوونی ئەنجامە کلینیکییەکان، ڕێڕەوی ٤ هەنگاوی حجزکردن بە واتسئەپ و پێشوازیی بەردەوام بە سێ زمان.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'دروستکردنی هەستێکی پزیشکیی ئارام و جێمتمانە لە ڕێگەی ڕەنگی مەڕمەڕ و سەوزی هێمن، ڕوونیی کارتی بەراوردی پێش و پاش، و سادەکردنی هەنگاوەکانی حجزکردن.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'بونیادنانی سیستەمەکە بە React و TypeScript و Tailwind CSS لەگەڵ ڕەوتی AI-Assisted بۆ دیزاینی لۆژیکی ٤ هەنگاوی حجزکردن و تێکەڵکردنی چاتبۆتی پێشوازیکاری AI.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'دروستکردنی پێشانگای پێش و پاش، پشکنینی ڕێڕەوی ناردنی زانیاریی حجز بۆ واتسئەپ، و تاقیکردنەوەی وەڵامدانەوەی چاتبۆت و هاوسەنگیی سێ زمانی لەسەر ئامێرەکان.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'پلاتفۆرمێکی کلینیکی بڵاوکراوە لەسەر Vercel کە حجزکردنی کات، پێشوازیی ٢٤/٧ بە AI و نمایشی ئەنجامەکان لە یەک ئەزمووندا یەکدەخات.',
      toolsHeading: 'تەکنەلۆژیا و ڕەوتی کار',
      technologiesAndTools: [
        'React & TypeScript',
        'AI Receptionist Integration',
        '4-Step WhatsApp Flow',
        'AI-Assisted Engineering',
        'Vercel',
      ],
    },
    'baslune-specialty-coffee': {
      classification: 'ai-assisted',
      classificationLabel: 'کۆنسێپتی دیزاینی AI-Assisted · AI-Assisted Design Concept',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'نیشاندانی چۆنیەتی گواستنەوەی یەک ناسنامەی براندی قاوەی تایبەت لە پاکێجینگ و کوپ و مێنۆی چاپکراوەوە بۆ ناو ئەزموونی وێبسایتێکی هاوچەرخ.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'دیاریکردنی تۆنی ڕەنگە گەرمەکانی ئێسپرێسۆ و عاجی و زێڕینی شامپاین، دانانی لۆگۆ و هیلالی BASLUNE، و بڕیاردان لەسەر فەزای ناوەوە و شێوازی پیشاندانی پاکێجەکان.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'بەرهەمهێنانی ١٠ تابلۆی پاکێجینگ و مێنۆ و ناوەوەی کافێ بە ڕەوتی ئاڕاستەکراوی AI-Assisted، هاوشانی پەرەپێدانی کۆنسێپتی ڕووکاری وێبسایتەکە و هەڵبژاردنی وردی تابلۆکان.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'هەڵبژاردن و پاکسازیکردنی ١٠ تابلۆ یەکگرتووەکە لە نێوان جۆرە جیاوازەکانی پاکێج، کوپی سیرامیک و گڵاسی سارد تا یەکیەتیی براند و ڕەنگ لە هەموو تابلۆکاندا بپارێزرێت.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'کەیس ستەدییەکی ١٠-تابلۆیی یەکگرتووی براند و وێب بۆ کۆنسێپتی قاوەی تایبەت (پڕۆژەی کۆنسێپت و دیمۆیە، نەک کاری کڕیار).',
      toolsHeading: 'ئامراز و ڕەوتی کار',
      technologiesAndTools: [
        'Art Direction & Curation',
        'AI-Assisted Visual Concepting',
        'Packaging & Menu Layout',
        'Web Concept Showcase',
      ],
    },
    'brand-identity-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'کۆنسێپتی دیزاینی AI-Assisted · AI-Assisted Design Concept',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'نیشاندانی ئەوەی چۆن یاساکانی ناسنامەی بینراو لە لۆگۆ و مۆری بازنەییەوە تا کارتی بازرگانی و پاکێجینگ بە یەک هاوسەنگی دەبەسترێنەوە.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'بڕیاردان لەسەر ئەندازەی مۆنۆگرام، کۆدی ڕەنگی سەرەکی و جیاکردنەوەی جۆری کاغەز و بەرگی مۆرەکان بۆ ئەوەی هەموو پارچەکان یەک دەنگی بینراویان هەبێت.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'بەکارهێنانی ڕەوتی AI-Assisted بۆ تاقیکردنەوەی بەکارهێنانی ستەیشنەری و مۆکئەپی پاکێجینگ لە ژێر ئاڕاستەکردن و هەڵبژاردنی وردی دیزایندا.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'ڕێکخستنی تابلۆی پێشکەشکردنی ناسنامە، پشکنینی ڕوونیی لۆگۆ لە قەبارەی بچووکدا و پەیوەستکردنی کۆدی ڕەنگ بە تایپۆگرافییەوە.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'تابلۆیەکی کۆنسێپتی ڕێکخراو بۆ ناسنامەی براند کە چوارچێوەیەکی ڕوون بۆ بونیادنانی براند دەخاتە ڕوو.',
      toolsHeading: 'ئامراز و ڕەوتی کار',
      technologiesAndTools: [
        'Visual Identity Direction',
        'AI-Assisted Concept Boards',
        'Typography & Color Systems',
      ],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'دیزاینی تاقیکاری · Experimental Design',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'تاقیکردنەوەی کۆنتراستی قەبارە، هاوسەنگیی پانتایی سپی و ڕیزبەندیی تایپۆگرافی لە پۆستەر و پاکێجینگی هاوچەرخدا.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'هەڵبژاردنی تۆنی مینیماڵیست، کەمکردنەوەی توخمی زیادە و گرنگیدان بە شێوەی ئەندازەیی و قورسایی فۆنت بۆ دروستکردنی هێزی بینراو.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'تێکەڵکردنی توێژینەوەی تایپۆگرافی و ڕێکخستنی پێکهاتەیی لەگەڵ بەرهەمهێنانی مۆکئەپ و پشکنینی پۆستەری AI-Assisted.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'دوووبارە پێوانەکردنی مەوداکانی دەوروبەری فۆنت، باشترکردنی کۆنتراست و یەکخستنی ئاستە بینراوەکانی نێوان پۆستەر و بەرگی پاکێج.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'خوێندنەوەیەکی گرافیکیی تاقیکاری کە شێوازی ڕێکخستنی پۆستەر و چاپەمەنی بە زمانی بینراوی BASLUNE دەخاتە ڕوو.',
      toolsHeading: 'ئامراز و ڕەوتی کار',
      technologiesAndTools: [
        'Editorial Poster Direction',
        'AI-Assisted Visual Exploration',
        'Print & Packaging Grids',
      ],
    },
    'social-media-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'کۆنسێپتی دیزاینی AI-Assisted · AI-Assisted Design Concept',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'بونیادنانی تۆنێکی بینراوی یەکگرتوو بۆ فیدی ئینستاگرام، ستۆری و کەمپەینەکان تا پەیامی براند بە خێرایی لەسەر شاشەی مۆبایل بخوێندرێتەوە.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'داڕشتنی هاوسەنگیی گریدی ٩-خانەیی، پێدانی قەبارەی ڕوون بە سەردێڕەکان و دانانی ڕیتمێکی ڕەنگی نەرم لە نێوان پۆستە یەک لە دوای یەکەکان.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'ڕێکخستنی سیستەمی قاڵبی سۆشیال میدیا و تاقیکردنەوەی بینراوی فید لە ڕێگەی ڕەوتی کۆنسێپتسازی AI-Assisted و پشکنینی دەستیی تۆن و فۆرمات.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'تاقیکردنەوەی خوێنراوەیی دەقەکان لە قەبارەی بچووکی فیددا و یەکخستنی جێگەی لۆگۆ و نیشانەی براند بە تەواوی لەسەر پۆست و ستۆرییەکان.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'کۆنسێپتێکی یەکگرتووی سۆشیال میدیا کە پلانێکی ڕوون بۆ ڕیتمی فید و کەمپەینی مانگانە پێشکەش دەکات.',
      toolsHeading: 'ئامراز و ڕەوتی کار',
      technologiesAndTools: [
        'Social Campaign Direction',
        '9-Grid Architecture',
        'AI-Assisted Concept Systems',
      ],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'دیزاینی تاقیکاری · Experimental Design',
      objectiveHeading: '١. ئامانجی پڕۆژە',
      objective:
        'تاقیکردنەوەی ڕیزبەندی خوێندنەوە، پێکهاتەی لاپەڕە و گونجاویی ڕووکاری وێبسایت لە نێوان شاشەی گەورەی دێسکتۆپ و مۆبایلدا.',
      creativeDirectionHeading: '٢. ئاڕاستەی داهێنان و بڕیارەکانم',
      creativeDirection:
        'دروستکردنی ڕووکارێکی هێمن بە کەمترین ئاڵۆزی، هاوسەنگیی پێکهاتەیی لە نێوان ستوونی دەق و وێنەدا و ئاشنابوونی خێرا بە بەشەکان.',
      workflowHeading: '٣. ئامراز و ڕەوتی کارکردنی AI-Assisted',
      workflow:
        'نەخشەسازی پێکهاتەی ڕێسپۆنسیڤ و پشکنینی چەندین جۆر ڕێکخستنی گرید بە هاوکاریی پڕۆتۆتایپینگ و دیزاین تۆکنی AI-Assisted.',
      implementationHeading: '٤. جێبەجێکردن و چاکسازییەکان',
      implementation:
        'ڕێکخستنی خاڵەکانی گۆڕانی شاشە (Breakpoints)، پشکنینی کۆنتراست و تاقیکردنەوەی خوێنراوەیی فۆنت لە دۆخی ستوونیی مۆبایلدا.',
      finalResultHeading: '٥. ئەنجامی کۆتایی',
      finalResult:
        'کۆنسێپتێکی تاقیکاریی UI/UX بۆ وێبسایت کە پێکهاتەیەکی پاک و ئامادە بۆ گەشەپێدانی فرۆنت-ئێند پێشکەش دەکات.',
      toolsHeading: 'ئامراز و ڕەوتی کار',
      technologiesAndTools: [
        'UI/UX Architecture',
        'Responsive Grid Tokens',
        'AI-Assisted Prototyping',
      ],
    },
  },
  en: {
    eloria: {
      classification: 'concept',
      classificationLabel: 'Concept Project',
      objectiveHeading: '1. Project Objective',
      objective:
        'Demonstrate how an editorial skincare storefront can combine calm product discovery, cart and checkout interactions, multilingual switching, and a demo admin view in one cohesive concept.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Defined an understated luxury atmosphere using generous ivory whitespace, warm editorial contrast, and quiet typography so skincare products stay central without visual noise.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Used AI-assisted prototyping to iterate rapidly on layout pacing and trilingual copy structure, paired with hand-structured HTML, CSS, and JavaScript storefront logic.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Built the responsive frontend for catalog filtering, cart updates, checkout simulation, and demo admin controls, refining mobile spacing and language transitions across viewports.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A live interactive concept storefront hosted on Cloudflare Workers showing end-to-end luxury e-commerce flows (built as a portfolio concept, not an active commercial store).',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'UI/UX Direction',
        'HTML / CSS / JavaScript',
        'AI-Assisted Prototyping',
        'Cloudflare Workers',
      ],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      objectiveHeading: '1. Project Objective',
      objective:
        'Deliver a fast, distraction-free residential website where prospective property buyers can browse listings, photography, and key details cleanly on mobile and desktop.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Put architectural photography first inside restrained property cards with clear specification hierarchy and direct contact paths rather than heavy visual clutter.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Combined custom interface layout decisions with an AI-assisted frontend workflow to structure semantic HTML, responsive CSS, and lightweight interactive scripts.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Refined property card alignment, tested image aspect ratios across breakpoints, and verified clean touch navigation on smaller phone screens prior to release.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A completed, fast-loading residential showcase website deployed live on GitHub Pages with clean responsiveness across devices.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'Responsive Web Design',
        'HTML / CSS / JavaScript',
        'AI-Assisted Workflow',
        'GitHub Pages',
      ],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      objectiveHeading: '1. Project Objective',
      objective:
        'Build a trilingual online storefront where shoppers can search, filter multi-category products, and manage a cart seamlessly in Sorani Kurdish, Arabic, or English.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Designed clean editorial product cards spanning apparel, tech, homeware, and skincare while maintaining identical visual balance across both RTL and LTR layouts.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Engineered with React, TypeScript, and Tailwind CSS alongside an AI-assisted development workflow for component structuring, filter logic, and trilingual copy consistency.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Tested instant RTL/LTR direction switching, refined category filtering and live search state, and fixed mobile cart spacing and touch targets.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A live, responsive trilingual e-commerce web application deployed on Vercel supporting smooth browsing and cart management.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'RTL / LTR Localization',
        'AI-Assisted Coding & QA',
        'Vercel',
      ],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      objectiveHeading: '1. Project Objective',
      objective:
        'Present residential towers, villas, and architectural interiors in a cohesive web showcase balancing large architectural plates with trilingual property information.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Gave architectural photography primary visual breathing room and paired calm dark/ivory contrast tokens with balanced typography rules for Kurdish, Arabic, and English.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Built with React, TypeScript, and Tailwind CSS supported by an AI-assisted workflow to organize the 10-plate property catalog and streamline responsive gallery state.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Polished gallery pacing, checked typography alignment across all three scripts, and tested mobile layout integrity before production deployment.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A live trilingual real estate showcase platform deployed on Vercel presenting 10 architectural plates with calm editorial structure.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'Trilingual RTL / LTR UI',
        'AI-Assisted Workflow',
        'Vercel',
      ],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'Completed Project',
      objectiveHeading: '1. Project Objective',
      objective:
        'Help trilingual clinic visitors in Erbil inspect treatment outcomes, ask reception questions 24/7, and complete appointment booking through a guided 4-step WhatsApp flow.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Chose calm marble and botanical clinical tones to reinforce medical trust, paired with transparent Before/After comparisons and a step-by-step booking UX.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Developed with React, TypeScript, and Tailwind CSS using AI-assisted workflows for multi-step booking state logic, multilingual alignment, and AI receptionist chatbot integration.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Verified WhatsApp booking payload handoffs, tested Before/After clarity on mobile screens, and refined chatbot prompt boundaries and trilingual responses.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A production clinic web platform live on Vercel uniting trilingual patient UX, Before/After clinical views, 4-step WhatsApp scheduling, and 24/7 AI reception.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'React & TypeScript',
        'AI Receptionist Integration',
        '4-Step WhatsApp Flow',
        'AI-Assisted Engineering',
        'Vercel',
      ],
    },
    'baslune-specialty-coffee': {
      classification: 'ai-assisted',
      classificationLabel: 'AI-Assisted Design Concept',
      objectiveHeading: '1. Project Objective',
      objective:
        'Explore how a unified specialty coffee brand identity translates across roast bags, cups, printed menus, interior ambiance, and a companion website concept.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Set the creative direction around warm espresso, ivory, and champagne gold tones, pairing the BASLUNE wordmark and crescent emblem across physical and digital touchpoints.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Generated and curated 10 brand, packaging, menu, and interior plates through an AI-assisted visual concepting workflow, combined with companion web UI concepting.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Reviewed, filtered, and refined visual outputs across multiple iterations to keep typography, emblem placement, packaging proportions, and tone consistent across all 10 plates.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A cohesive 10-plate AI-assisted coffee brand and website concept showcase demonstrating full cross-channel creative direction (concept showcase, not a client commission).',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'Art Direction & Curation',
        'AI-Assisted Visual Concepting',
        'Packaging & Menu Layout',
        'Web Concept Showcase',
      ],
    },
    'brand-identity-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'AI-Assisted Design Concept',
      objectiveHeading: '1. Project Objective',
      objective:
        'Demonstrate how visual identity rules—wordmarks, circular seals, color tokens, and stationery guidelines—stay consistent across print and packaging surfaces.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Directed the monogram geometry, balanced negative-space rules, tactile ivory paper palette, and typography hierarchy across stationery and packaging mockups.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Used AI-assisted concept generation paired with deliberate creative direction and curation to explore cohesive brand stationery and identity presentation boards.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Checked mark legibility at small card scale, calibrated color consistency across surfaces, and organized the visual identity board for portfolio inspection.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'A curated AI-assisted brand identity board illustrating complete stationery, seal, and packaging direction.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'Visual Identity Direction',
        'AI-Assisted Concept Boards',
        'Typography & Color Systems',
      ],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'Experimental Design',
      objectiveHeading: '1. Project Objective',
      objective:
        'Test expressive typographic scale contrast, intentional negative space, and editorial balance across minimalist poster and packaging sleeve concepts.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Stripped away excess ornament to focus on geometric structure, restrained gold-accent hierarchy, and crisp ink-to-paper visual rhythm.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Combined editorial grid studies and coded layout structure with AI-assisted visual exploration for rapid poster and print concept iteration.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Adjusted headline-to-margin proportions, refined contrast across warm paper grounds, and selected the strongest geometric compositions.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'An experimental graphic design study highlighting editorial discipline, poster hierarchy, and print packaging balance.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'Editorial Poster Direction',
        'AI-Assisted Visual Exploration',
        'Print & Packaging Grids',
      ],
    },
    'social-media-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'AI-Assisted Design Concept',
      objectiveHeading: '1. Project Objective',
      objective:
        'Establish repeatable brand consistency across mobile-first 9-grid feeds, vertical stories, and promotional campaign layouts.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Defined modular 9-grid rhythm, clean focal framing, and high-contrast headline hierarchy so adjacent feed tiles feel unified rather than fragmented.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Combined structured social campaign planning with AI-assisted visual concepting and coded template styling to maintain consistent emblem placement and palette balance.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Tested headline legibility at small mobile feed widths and verified consistent spacing and logo proportions across posts and stories.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'An AI-assisted social media design system presenting a cohesive 9-grid visual direction and story layout structure.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'Social Campaign Direction',
        '9-Grid Architecture',
        'AI-Assisted Concept Systems',
      ],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'Experimental Design',
      objectiveHeading: '1. Project Objective',
      objective:
        'Refine section pacing, readable web typography, and clear navigation hierarchy across wide desktop and compact mobile screens.',
      creativeDirectionHeading: '2. Creative Direction & Decisions',
      creativeDirection:
        'Chose calm neutral surfaces, generous vertical breathing room, and predictable visual anchors so users scan content effortlessly.',
      workflowHeading: '3. Tools & AI-Assisted Workflow',
      workflow:
        'Explored multi-viewport layouts using responsive grid systems, design tokens, and AI-assisted UI prototyping.',
      implementationHeading: '4. Implementation & Refinements',
      implementation:
        'Calibrated desktop-to-mobile breakpoint shifts, checked contrast readability, and simplified interactive controls to keep the interface uncluttered.',
      finalResultHeading: '5. Final Result',
      finalResult:
        'An experimental web UI architecture concept demonstrating disciplined spacing, contrast, and cross-device layout parity.',
      toolsHeading: 'Tools & Workflow',
      technologiesAndTools: [
        'UI/UX Architecture',
        'Responsive Grid Tokens',
        'AI-Assisted Prototyping',
      ],
    },
  },
  ar: {
    eloria: {
      classification: 'concept',
      classificationLabel: 'مشروع مفاهيمي · Concept Project',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'تقديم نموذج عملي لمتجر عناية بالبشرة يجمع بين تصفح المنتجات بهدوء، وسلة التسوق وإتمام الطلب، وتبديل اللغات، ولوحة إدارة تجريبية في تجربة واحدة.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'اعتماد طابع فخامة هادئ يرتكز على المساحات العاجية الواسعة والتباين الطباعي المتزن لتبقى المنتجات في الصدارة دون تشويش بصري.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'استخدام النمذجة الأولية بمساعدة الذكاء الاصطناعي لتسريع اختبار تخطيط الصفحات والنصوص متعددة اللغات، مع بناء الواجهة بـ HTML وCSS وJavaScript.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'برمجة تصفية المنتجات وتحديث السلة ومحاكاة الدفع ولوحة الإدارة التجريبية، ثم اختبار سرعة التفاعل وتوافق الشاشات الصغيرة قبل النشر.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'نموذج متجر تفاعلي مباشر منشور على Cloudflare Workers يستعرض تجربة تجارة إلكترونية متكاملة (مشروع مفهومي للمحفظة وليس متجراً تجارياً فعلياً).',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'UI/UX Direction',
        'HTML / CSS / JavaScript',
        'AI-Assisted Prototyping',
        'Cloudflare Workers',
      ],
    },
    'real-estate': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل · Completed Project',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'توفير موقع عقاري سريع وخالٍ من التعقيد يتيح للمستخدمين استعراض العقارات والصور والمواصفات الأساسية بوضوح عبر الهاتف وسطح المكتب.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'منح التصوير المعماري الأولوية البصرية داخل بطاقات منظمة بتسلسل واضح للبيانات ومسارات تواصل مباشرة.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'الجمع بين قرارات التخطيط المخصصة وسير عمل مدعوم بالذكاء الاصطناعي لكتابة وهيكلة كود HTML/CSS/JS خفيف الوزن.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'ضبط محاذاة بطاقات العقارات، ومراجعة أبعاد الصور عبر مختلف القياسات، واختبار سهولة اللمس والتنقل على شاشات الهواتف.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'موقع عقارات مكتمل وسريع التحميل منشور مباشرة على GitHub Pages بتوافق سلس عبر جميع الأجهزة.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'Responsive Web Design',
        'HTML / CSS / JavaScript',
        'AI-Assisted Workflow',
        'GitHub Pages',
      ],
    },
    'baslune-commerce': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل · Completed Project',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'بناء متجر إلكتروني ثلاثي اللغات يتيح للمستخدم البحث والتصفية عبر عدة فئات وإدارة سلة التسوق بسلاسة بالكوردية والعربية والإنجليزية.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'تصميم بطاقات منتجات تحريرية موحدة تشمل الأزياء والتقنية والمنزل والعناية بالبشرة مع توازن بصري متطابق في اتجاهي RTL وLTR.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'التطوير باستخدام React وTypeScript وTailwind CSS مع مسار عمل مدعوم بالذكاء الاصطناعي لبناء المكونات ومنطق التصفية وتناسق النصوص ثلاثية اللغات.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'اختبار التحويل الفوري لاتجاه RTL وLTR، وضبط حالة البحث والتصفية، وتحسين تباعد سلة التسوق وأزرار اللمس على الهاتف.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'منصة تجارة إلكترونية ثلاثية اللغات منشورة وفعالة على Vercel توفر تجربة تصفح وشراء واضحة وسريعة.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'RTL / LTR Localization',
        'AI-Assisted Coding & QA',
        'Vercel',
      ],
    },
    'baslune-real-estate-platform': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل · Completed Project',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'عرض الأبراج السكنية والفلل والتصاميم الداخلية في منصة ويب متماسكة توازن بين جودة اللوحات المعمارية ووضوح المعلومات بثلاث لغات.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'إعطاء التصوير المعماري المساحة الأساسية مع لوحة ألوان داكنة وعاجية هادئة وتنسيق خطوط مضبوط للكوردية والعربية والإنجليزية.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'بناء التطبيق عبر React وTypeScript وTailwind CSS بالاستعانة بسير عمل AI-Assisted لتنظيم كتالوج اللوحات الـ ١٠ وتخطيط المعرض المتجاوب.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'تحسين إيقاع عرض المعرض، ومراجعة اتجاه الخطوط الثلاثة، واختبار استقرار الشبكة المعمارية على الهواتف قبل النشر.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'منصة عقارية ثلاثية اللغات منشورة على Vercel تعرض ١٠ لوحات معمارية ببنية تحريرية واضحة ومتزنة.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'React & TypeScript',
        'Tailwind CSS',
        'Trilingual RTL / LTR UI',
        'AI-Assisted Workflow',
        'Vercel',
      ],
    },
    'baslune-clinicu': {
      classification: 'completed',
      classificationLabel: 'مشروع مكتمل · Completed Project',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'تمكين زوار العيادة في أربيل بثلاث لغات من الاطلاع على النتائج السريرية، وطرح الاستفسارات على مدار الساعة، وحجز المواعيد عبر مسار واتساب من ٤ خطوات.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'اختيار ألوان طبية هادئة من الرخام والأخضر النباتي لتعزيز الثقة، مع مقارنة شفافة لنتائج قبل وبعد وتجربة حجز مقسمة لخطوات واضحة.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'تطوير الواجهة بـ React وTypeScript وTailwind CSS مع مسار عمل مدعوم بالذكاء الاصطناعي لمنطق خطوات الحجز الأربع ودمج مساعد الاستقبال الذكي.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'اختبار تمرير بيانات الحجز إلى واتساب، ومراجعة وضوح صور قبل وبعد على الهاتف، وضبط ردود المساعد الذكي باللغات الثلاث.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'منصة عيادة متكاملة منشورة على Vercel تجمع بين الواجهة ثلاثية اللغات، ومعرض النتائج، وحجز الواتساب، والاستقبال الذكي على مدار الساعة.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'React & TypeScript',
        'AI Receptionist Integration',
        '4-Step WhatsApp Flow',
        'AI-Assisted Engineering',
        'Vercel',
      ],
    },
    'baslune-specialty-coffee': {
      classification: 'ai-assisted',
      classificationLabel: 'مفهوم تصميم بمساعدة AI · AI-Assisted Design Concept',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'استكشاف كيفية ترجمة هوية علامة قهوة مختصة بشكل متماسك عبر أكياس التغليف والأكواب والقوائم المطبوعة والفضاء الداخلي ومفهوم الموقع.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'تحديد التوجه البصري بدرجات الإسبريسو الدافئ والعاجي والذهبي الهادئ، وتثبيت الشعار ورمز الهلال عبر نقاط التماس المادية والرقمية.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'توليد وانتقاء ١٠ لوحات للتغليف والقوائم والتصميم الداخلي عبر مسار عمل مفاهيمي مدعوم بالذكاء الاصطناعي إلى جانب تصميم مفهوم واجهة الويب.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'مراجعة وتنقيح المخرجات عبر عدة جولات لضبط تناسق الخطوط وموضع الشعار ونسب التغليف والطابع اللوني في اللوحات العشر.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'دراسة حالة متكاملة من ١٠ لوحات لمفهوم علامة وموقع قهوة مختصة بمساعدة AI (مشروع عرض مفاهيمي وليس عملاً تجارياً لعميل).',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'Art Direction & Curation',
        'AI-Assisted Visual Concepting',
        'Packaging & Menu Layout',
        'Web Concept Showcase',
      ],
    },
    'brand-identity-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'مفهوم تصميم بمساعدة AI · AI-Assisted Design Concept',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'توضيح كيفية الحفاظ على ثبات قواعد الهوية البصرية من الشعار والأختام الدائرية ولوحة الألوان حتى القرطاسية المطبوعة والتغليف.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'توجيه هندسة المونوغرام، وقواعد المساحة الفارغة، وخامات الورق العاجي، وتسلسل الخطوط عبر نماذج القرطاسية والتغليف.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'استخدام توليد المفاهيم بمساعدة الذكاء الاصطناعي مع الانتقاء والتوجيه الإبداعي الدقيق لبناء لوحات عرض متكاملة للهوية والقرطاسية.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'مراجعة وضوح الشعار عند تصغيره على البطاقات، ومعايرة تناسق الألوان عبر الأسطح، وتنسيق لوحة الهوية للمعاينة.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'لوحة هوية بصرية منتقاة بمساعدة AI توضّح التوجيه الكامل للقرطاسية والأختام والتغليف.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'Visual Identity Direction',
        'AI-Assisted Concept Boards',
        'Typography & Color Systems',
      ],
    },
    'graphic-design-concept': {
      classification: 'experimental',
      classificationLabel: 'تصميم تجريبي · Experimental Design',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'اختبار تباين الأحجام الطباعية، والمساحات البيضاء المقصودة، والتوازن التحريري في تصاميم الملصقات البسيطة وأغلفة التغليف.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'إزالة الزخارف الزائدة والتركيز على البنية الهندسية واللمسات الذهبية الهادئة وتوازن الحبر مع الورق.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'الدمج بين دراسات الشبكة التحريرية والاستكشاف البصري بمساعدة الذكاء الاصطناعي لتطوير نماذج ملصقات ومطبوعات سريعة.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'تعديل نسب العناوين إلى الهوامش، وتحسين التباين على الخلفيات الورقية الدافئة، وانتقاء التكوينات الهندسية الأكثر اتزاناً.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'دراسة تصميم جرافيكي تجريبية تبرز الانضباط التحريري وتسلسل الملصقات وتوازن المطبوعات.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'Editorial Poster Direction',
        'AI-Assisted Visual Exploration',
        'Print & Packaging Grids',
      ],
    },
    'social-media-concept': {
      classification: 'ai-assisted',
      classificationLabel: 'مفهوم تصميم بمساعدة AI · AI-Assisted Design Concept',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'تحقيق اتساق بصري متكرر للعلامة التجارية عبر شبكة إنستغرام من ٩ خانات وقوالب القصص وتصاميم الحملات على الهاتف.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'تحديد إيقاع شبكة 9-Grid المعيارية وتأطير العناصر الأساسية وتباين العناوين بحيث تبدو المنشورات المتجاورة كنظام واحد مترابط.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'دمج تخطيط حملات التواصل الاجتماعي مع التوليد المفاهيمي بمساعدة الذكاء الاصطناعي وتنسيق القوالب البرمجية لضبط موضع الشعار والألوان.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'اختبار مقروئية العناوين عند عرضها بمقاسات الهاتف الصغيرة، والتحقق من اتساق الهوامش ونسب الشعار عبر المنشورات والقصص.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'نظام تصميم سوشيال ميديا بمساعدة AI يعرض توجيهاً بصرياً متماسكاً لشبكة المنشورات وقوالب القصص.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'Social Campaign Direction',
        '9-Grid Architecture',
        'AI-Assisted Concept Systems',
      ],
    },
    'website-design-concept': {
      classification: 'experimental',
      classificationLabel: 'تصميم تجريبي · Experimental Design',
      objectiveHeading: '١. هدف المشروع',
      objective:
        'صقل إيقاع الأقسام وقراءة نصوص الويب وتسلسل التنقل الواضح بين شاشات سطح المكتب الواسعة وشاشات الهاتف المدمجة.',
      creativeDirectionHeading: '٢. التوجيه الإبداعي والقرارات التصميمية',
      creativeDirection:
        'اعتماد أسطح محايدة هادئة ومساحات تنفس رأسية سخية ونقاط ارتكاز بصرية واضحة لتسهيل التصفح السريع.',
      workflowHeading: '٣. الأدوات وسير العمل بمساعدة AI',
      workflow:
        'استكشاف تخطيطات متعددة القياسات باستخدام أنظمة الشبكات المتجاوبة ورموز التصميم والنمذجة الأولية بمساعدة AI.',
      implementationHeading: '٤. التنفيذ والتحسينات',
      implementation:
        'معايرة انتقالات الشبكة بين سطح المكتب والهاتف، ومراجعة تباين القراءة، وتبسيط عناصر التحكم للحفاظ على نظافة الواجهة.',
      finalResultHeading: '٥. النتيجة النهائية',
      finalResult:
        'مفهوم تجريبي لهندسة واجهات الويب يوضّح انضباط المسافات والتباين وتكافؤ التخطيط عبر الأجهزة.',
      toolsHeading: 'الأدوات وسير العمل',
      technologiesAndTools: [
        'UI/UX Architecture',
        'Responsive Grid Tokens',
        'AI-Assisted Prototyping',
      ],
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
    graphicTitle: 'پۆرتفۆلیۆی دیزاینی گرافیک — ٥٠ نموونەی کۆنسێپت',
    graphicSubtitle:
      '٥٠ نموونەی دیزاینی گرافیک کە لە ڕێگەی ئاڕاستەکردنی هونەری، کۆنسێپتسازی AI-Assisted و پێکهاتەی کۆدکراو پەرەیان پێدراوە — بە پاراستنی تەواوی لۆگۆی فەرمیی BASLUNE.',
    socialTitle: 'پۆرتفۆلیۆی دیزاینی سۆشیال میدیا — ٥٠ نموونەی کۆنسێپت',
    socialSubtitle:
      '٥٠ کۆنسێپتی دیزاینی سۆشیال میدیا و کەمپەین کە بە ڕەوتی AI-Assisted و ڕێکخستنی تایپۆگرافی و گرید ئامادەکراون و بە لۆگۆی فەرمیی BASLUNE پێشکەش کراون.',
    exploreAllGraphic: 'کردنەوەی هەموو ٥٠ نموونەی گرافیک',
    exploreAllSocial: 'کردنەوەی هەموو ٥٠ نموونەی سۆشیال میدیا',
    beforeAfterToggleShow: 'بینینی بەراوردی پێش و پاش',
    beforeAfterToggleHide: 'داخستنی پێش و پاش',
  },
  en: {
    graphicTitle: 'Graphic Design Portfolio — 50 Concept Works',
    graphicSubtitle:
      '50 graphic design concepts produced through art direction, AI-assisted visual exploration, and coded composition templates — each anchored by the unmodified official BASLUNE logo.',
    socialTitle: 'Social Media Design Portfolio — 50 Concept Works',
    socialSubtitle:
      '50 social media campaign and feed concepts created using AI-assisted visual direction and structured layout templates featuring the unmodified official BASLUNE mark.',
    exploreAllGraphic: 'Explore All 50 Graphic Concepts',
    exploreAllSocial: 'Explore All 50 Social Media Concepts',
    beforeAfterToggleShow: 'View Before & After Comparison',
    beforeAfterToggleHide: 'Hide Before & After',
  },
  ar: {
    graphicTitle: 'معرض التصميم الجرافيكي — ٥٠ عملاً مفاهيمياً',
    graphicSubtitle:
      '٥٠ مفهوماً للتصميم الجرافيكي أُنتجت عبر التوجيه الفني والاستكشاف البصري بمساعدة الذكاء الاصطناعي وقوالب التكوين البرمجية — مع الحفاظ التام على شعار BASLUNE الرسمي.',
    socialTitle: 'معرض تصميم السوشيال ميديا — ٥٠ عملاً مفاهيمياً',
    socialSubtitle:
      '٥٠ مفهوماً لحملات ومنشورات التواصل الاجتماعي أُعدّت بمساعدة الذكاء الاصطناعي وتنسيقات الشبكة المعيارية باستخدام شعار BASLUNE الأصلي دون تعديل.',
    exploreAllGraphic: 'استعراض الـ ٥٠ مفهوماً جرافيكياً',
    exploreAllSocial: 'استعراض الـ ٥٠ مفهوماً للسوشيال ميديا',
    beforeAfterToggleShow: 'عرض مقارنة قبل وبعد',
    beforeAfterToggleHide: 'إخفاء مقارنة قبل وبعد',
  },
};

export const OPPORTUNITIES_COPY: Record<SiteLanguage, OpportunitiesCopy> = {
  ku: {
    kicker: 'دەرفەتی کار و هاوبەشی',
    title: 'ئامادەی کار و دەرفەتی نوێ',
    subtitle:
      'ئامادەم بۆ بەشداریکردن لە تیمە تەکنیکی و داهێنەرەکان، جێبەجێکردنی پڕۆژەی سەربەخۆ، یان هاوبەشیی دروستکردنی بەرهەمی دیجیتاڵی.',
    items: [
      {
        id: 'full-time',
        index: '01',
        title: 'کاری فول-تایم (Full-Time)',
        detail:
          'ڕۆڵی دیزاینەری دیجیتاڵی، دیزاینەری گرافیک، UI/UX، یان گەشەپێدەری وێب بە یارمەتیی AI.',
      },
      {
        id: 'freelance',
        index: '02',
        title: 'پڕۆژەی فریلانس',
        detail:
          'پڕۆژەی دیاریکراوی وێبسایت، ڕووکاری UI/UX، کەمپەینی بینراو و براندسازی بە پەیوەندیی ڕوون.',
      },
      {
        id: 'collaboration',
        index: '03',
        title: 'هاوبەشیی داهێنەرانە و تەکنیکی',
        detail:
          'کارکردنی هاوبەش لەگەڵ ستۆدیۆکان، کۆمپانیاکان و گەشەپێدەران لە قۆناغی بیرۆکەوە تا تاقیکردنەوە.',
      },
    ],
    contactCta: 'پەیوەندی',
  },
  en: {
    kicker: 'Availability & Work',
    title: 'Available for Opportunities',
    subtitle:
      'Open to joining design and web engineering teams, taking on focused project scopes, and building practical digital work together.',
    items: [
      {
        id: 'full-time',
        index: '01',
        title: 'Full-time employment',
        detail:
          'Open to Graphic Design, Digital Design, UI/UX, and AI-Assisted Frontend Web Developer roles.',
      },
      {
        id: 'freelance',
        index: '02',
        title: 'Freelance projects',
        detail:
          'Focused engagements for websites, responsive UI/UX systems, visual identity boards, and social campaign direction.',
      },
      {
        id: 'collaboration',
        index: '03',
        title: 'Creative and technical collaboration',
        detail:
          'Partnering with agencies, studios, and founders across direction, prototyping, testing, and refinement.',
      },
    ],
    contactCta: 'Contact',
  },
  ar: {
    kicker: 'العمل والتعاون',
    title: 'متاح لفرص العمل والتعاون',
    subtitle:
      'مستعد للانضمام إلى الفرق الإبداعية والتقنية، أو تنفيذ مشاريع مستقلة واضحة النطاق، أو التعاون في تطوير منتجات رقمية متقنة.',
    items: [
      {
        id: 'full-time',
        index: '01',
        title: 'العمل بدوام كامل',
        detail:
          'أدوار التصميم الجرافيكي، التصميم الرقمي، UI/UX، أو تطوير الويب بمساعدة الذكاء الاصطناعي.',
      },
      {
        id: 'freelance',
        index: '02',
        title: 'مشاريع العمل الحر',
        detail:
          'تنفيذ مواقع الويب المتجاوبة، وأنظمة UI/UX، ولوحات الهوية البصرية، وتوجيه حملات التواصل الاجتماعي.',
      },
      {
        id: 'collaboration',
        index: '03',
        title: 'التعاون الإبداعي والتقني',
        detail:
          'شراكة عملية مع الاستوديوهات والشركات والمؤسسين من مرحلة التوجيه والنماذج الأولية حتى الاختبار والتسليم.',
      },
    ],
    contactCta: 'تواصل معي',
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
    heading: 'پەیوەندیی ڕاستەوخۆ',
    subtitle:
      'بۆ دەرفەتی کار (Full-Time)، پڕۆژەی فریلانس یان هاوبەشیی داهێنەرانە و تەکنیکی، ڕاستەوخۆ لە ڕێگەی ئەم کەناڵانەوە پەیوەندیم پێوە بکە.',
  },
  en: {
    heading: 'Direct Contact',
    subtitle:
      'For full-time roles, freelance inquiries, or creative and technical collaborations with Abdulbasit Shwan Karem, reach out via any verified channel below.',
  },
  ar: {
    heading: 'التواصل المباشر',
    subtitle:
      'لفرص التوظيف بدوام كامل، أو مشاريع العمل الحر، أو التعاون الإبداعي والتقني مع عبدالباسط شوان كريم، يمكنكم التواصل مباشرة عبر القنوات الموثقة أدناه.',
  },
};
